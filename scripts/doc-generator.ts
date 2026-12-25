import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parse } from "svelte/compiler";
import ts from "typescript";

import type { PropRow } from "../src/docs/types.js";

export const COMPONENT_CATEGORIES = [
  "Actions",
  "Forms",
  "Layout",
  "Navigation",
  "Data Display",
  "Feedback",
  "Overlays",
] as const;

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number];

export interface GeneratedDemoDef {
  name: string;
  title?: string;
  description?: string;
}

export interface GeneratedComponentDoc {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  importCode: string;
  uiSdkSlug?: string;
  demos: GeneratedDemoDef[];
  props: PropRow[];
}

interface ParsedComponentMeta {
  componentName: string;
  title?: string;
  summary: string;
  category?: ComponentCategory;
  uiSdkSlug?: string;
  slug?: string;
}

interface ExtractedTvVariant {
  name: string;
  type: string;
  default?: string;
  description: string;
}

interface ParsedJsDoc {
  description: string;
  typeTag?: string;
  defaultTag?: string;
}

const ROOT = process.cwd();
const LIB_COMPONENTS_DIR = resolve(ROOT, "src/lib/components");
const DEMOS_DIR = resolve(ROOT, "src/docs/demos");
const CATEGORY_SET = new Set<string>(COMPONENT_CATEGORIES);

function normalizeType(raw: string): string {
  return raw.replaceAll(/\s+/g, " ").trim();
}

function unquoteKey(raw: string): string {
  return raw.replace(/^["']|["']$/g, "");
}

function parseLeadingJsDoc(sourceText: string, node: ts.Node): ParsedJsDoc | undefined {
  const ranges = ts.getLeadingCommentRanges(sourceText, node.getFullStart());
  if (!ranges || ranges.length === 0) return undefined;
  const last = ranges[ranges.length - 1]!;
  const raw = sourceText.slice(last.pos, last.end);
  if (!raw.startsWith("/**")) return undefined;

  const body = raw
    .replace(/^\/\*\*/, "")
    .replace(/\*\/$/, "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*\*\s?/, "").trimEnd());

  const descLines: string[] = [];
  let typeTag: string | undefined;
  let defaultTag: string | undefined;

  for (const line of body) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const typeMatch = trimmed.match(/^@type\s+\{(.+)\}$/);
    if (typeMatch) {
      typeTag = typeMatch[1]!.trim();
      continue;
    }
    const defaultMatch = trimmed.match(/^@default\s+(.+)$/);
    if (defaultMatch) {
      defaultTag = defaultMatch[1]!.trim();
      continue;
    }
    if (trimmed.startsWith("@")) continue;
    descLines.push(trimmed);
  }

  const description = descLines.join(" ").trim();
  if (!description && !typeTag && !defaultTag) return undefined;
  return { description, typeTag, defaultTag };
}

function inferTypeFromDefault(defaultExpr: string): string {
  const trimmed = defaultExpr.trim();
  if (/^["'`]/.test(trimmed)) return "string";
  if (trimmed === "true" || trimmed === "false") return "boolean";
  if (/^-?\d+(\.\d+)?(\s*[/+\-*]\s*\d+(\.\d+)?)*$/.test(trimmed)) return "number";
  return "unknown";
}

function sliceScriptContent(rawSvelte: string, script: { content: unknown } | null): string {
  if (!script) return "";
  const content = script.content as { start: number; end: number };
  return rawSvelte.slice(content.start, content.end);
}

function parseComponentComment(rawSvelte: string): {
  meta?: ParsedComponentMeta;
  moduleCode: string;
  instanceCode: string;
} {
  const ast = parse(rawSvelte, { modern: true });
  let meta: ParsedComponentMeta | undefined;

  for (const node of ast.fragment.nodes) {
    if (node.type === "Comment") {
      const text = node.data.trim();
      if (text.startsWith("@component")) {
        meta = parseAtComponentText(text);
        break;
      }
    } else if (node.type === "Text" && !node.data.trim()) {
      continue;
    } else {
      break;
    }
  }

  return {
    meta,
    moduleCode: sliceScriptContent(rawSvelte, ast.module),
    instanceCode: sliceScriptContent(rawSvelte, ast.instance),
  };
}

function parseAtComponentText(text: string): ParsedComponentMeta | undefined {
  const lines = text
    .replace(/^@component\b/, "")
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim());

  const first = lines[0] ?? "";
  const headerMatch = first.match(/^`([^`]+)`\s*[—–-]\s*(.+)$/);
  if (!headerMatch) return undefined;

  const componentName = headerMatch[1]!.trim();
  const summary = headerMatch[2]!.trim();
  let title: string | undefined;
  let category: ComponentCategory | undefined;
  let uiSdkSlug: string | undefined;
  let slug: string | undefined;

  for (const line of lines.slice(1)) {
    const titleMatch = line.match(/^-\s*Title:\s*(.+)$/);
    if (titleMatch) {
      title = titleMatch[1]!.trim();
      continue;
    }
    const catMatch = line.match(/^-\s*Category:\s*(.+)$/);
    if (catMatch) {
      const candidate = catMatch[1]!.trim();
      if (!CATEGORY_SET.has(candidate)) {
        throw new Error(`Unknown @component Category "${candidate}" in ${componentName}`);
      }
      category = candidate as ComponentCategory;
      continue;
    }
    const uiSdkMatch = line.match(
      /^-\s*UI SDK:\s*https:\/\/ui-sdk\.dev\/docs\/svelte\/components\/([^/\s]+)/,
    );
    if (uiSdkMatch) {
      uiSdkSlug = uiSdkMatch[1]!.trim();
      continue;
    }
    const docsMatch = line.match(
      /^-\s*Docs:\s*https:\/\/mkx419\.github\.io\/rize-ui\/components\/([^/\s]+)\/?/,
    );
    if (docsMatch) {
      slug = docsMatch[1]!.trim();
    }
  }

  return { componentName, title, summary, category, uiSdkSlug, slug };
}

function extractTvDefinitions(code: string, fileLabel: string): Map<string, ExtractedTvVariant[]> {
  const sf = ts.createSourceFile(fileLabel, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const result = new Map<string, ExtractedTvVariant[]>();

  function visit(node: ts.Node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer &&
      ts.isCallExpression(node.initializer) &&
      ts.isIdentifier(node.initializer.expression) &&
      node.initializer.expression.text === "tv"
    ) {
      const arg = node.initializer.arguments[0];
      if (arg && ts.isObjectLiteralExpression(arg)) {
        const defaultMap = new Map<string, string>();
        let variantsObj: ts.ObjectLiteralExpression | undefined;

        for (const prop of arg.properties) {
          if (!ts.isPropertyAssignment(prop)) continue;
          const key = unquoteKey(prop.name.getText(sf));
          if (key === "variants" && ts.isObjectLiteralExpression(prop.initializer)) {
            variantsObj = prop.initializer;
          } else if (key === "defaultVariants" && ts.isObjectLiteralExpression(prop.initializer)) {
            for (const dp of prop.initializer.properties) {
              if (!ts.isPropertyAssignment(dp)) continue;
              defaultMap.set(unquoteKey(dp.name.getText(sf)), dp.initializer.getText(sf).trim());
            }
          }
        }

        if (variantsObj) {
          const list: ExtractedTvVariant[] = [];
          for (const vp of variantsObj.properties) {
            if (!ts.isPropertyAssignment(vp) || !ts.isObjectLiteralExpression(vp.initializer)) {
              continue;
            }
            const name = unquoteKey(vp.name.getText(sf));
            const keys = vp.initializer.properties
              .filter(
                (p): p is ts.PropertyAssignment | ts.ShorthandPropertyAssignment =>
                  ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p),
              )
              .map((p) => `"${unquoteKey(p.name.getText(sf))}"`);
            if (keys.length === 0) continue;
            const jsdoc = parseLeadingJsDoc(code, vp);
            list.push({
              name,
              type: keys.join(" | "),
              default: defaultMap.get(name),
              description: jsdoc?.description ?? "",
            });
          }
          if (list.length > 0) {
            result.set(node.name.text, list);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return result;
}

function collectTypeofIdentifiers(node: ts.Node, out: Set<string>) {
  if (ts.isTypeQueryNode(node) && ts.isIdentifier(node.exprName)) {
    out.add(node.exprName.text);
  }
  ts.forEachChild(node, (child) => collectTypeofIdentifiers(child, out));
}

function extractPropsFromSvelte(
  absPath: string,
  componentDir: string,
  subComponentName?: string,
): PropRow[] {
  const raw = readFileSync(absPath, "utf8");
  const { moduleCode, instanceCode } = parseComponentComment(raw);

  // 1. Collect local tv() definitions from <script module> and any imported ./variants.ts
  const tvDefs = extractTvDefinitions(moduleCode, `${absPath}#module`);

  const instanceSf = ts.createSourceFile(
    `${absPath}#instance`,
    instanceCode,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  // Check if instance script imports from ./variants.js
  for (const stmt of instanceSf.statements) {
    if (
      ts.isImportDeclaration(stmt) &&
      ts.isStringLiteral(stmt.moduleSpecifier) &&
      stmt.moduleSpecifier.text === "./variants.js"
    ) {
      const variantsTsPath = join(componentDir, "variants.ts");
      if (existsSync(variantsTsPath)) {
        const externalTvs = extractTvDefinitions(
          readFileSync(variantsTsPath, "utf8"),
          variantsTsPath,
        );
        for (const [k, v] of externalTvs) tvDefs.set(k, v);
      }
    }
  }

  // 2. Collect interfaces declared in instance script
  const interfaces = new Map<string, ts.InterfaceDeclaration>();
  for (const stmt of instanceSf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) {
      interfaces.set(stmt.name.text, stmt);
    }
  }

  // 3. Find `let { ... }: <Type> = $props()`
  let propsDecl: ts.VariableDeclaration | undefined;
  function findPropsDecl(node: ts.Node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.initializer &&
      ts.isCallExpression(node.initializer) &&
      ts.isIdentifier(node.initializer.expression) &&
      node.initializer.expression.text === "$props"
    ) {
      propsDecl = node;
      return;
    }
    ts.forEachChild(node, findPropsDecl);
  }
  findPropsDecl(instanceSf);
  if (!propsDecl) return [];

  // Map destructured defaults & inline JSDoc on $props() bindings
  const destructuredDefaults = new Map<string, string>();
  const documentedBindings: Array<{
    name: string;
    defaultExpr?: string;
    jsdoc: ParsedJsDoc;
  }> = [];

  if (ts.isObjectBindingPattern(propsDecl.name)) {
    for (const el of propsDecl.name.elements) {
      if (el.dotDotDotToken) continue;
      const propName = unquoteKey((el.propertyName ?? el.name).getText(instanceSf));
      let defaultExpr: string | undefined;
      if (el.initializer) {
        const initText = el.initializer.getText(instanceSf).trim();
        if (!initText.startsWith("$bindable(")) {
          defaultExpr = initText;
          destructuredDefaults.set(propName, initText);
        } else {
          const inner = initText.slice("$bindable(".length, -1).trim();
          if (inner) {
            defaultExpr = inner;
            destructuredDefaults.set(propName, inner);
          }
        }
      }
      const jsdoc = parseLeadingJsDoc(instanceCode, el);
      if (jsdoc) {
        documentedBindings.push({ name: propName, defaultExpr, jsdoc });
      }
    }
  }

  // 4. Identify referenced tv() identifiers & own PropertySignatures from the $props() type
  const referencedTypeof = new Set<string>();
  const ownSignatures: ts.PropertySignature[] = [];

  function inspectTypeNode(typeNode: ts.TypeNode | undefined) {
    if (!typeNode) return;
    collectTypeofIdentifiers(typeNode, referencedTypeof);
    if (ts.isTypeReferenceNode(typeNode) && ts.isIdentifier(typeNode.typeName)) {
      const iface = interfaces.get(typeNode.typeName.text);
      if (iface) {
        if (iface.heritageClauses) {
          for (const clause of iface.heritageClauses) {
            collectTypeofIdentifiers(clause, referencedTypeof);
          }
        }
        for (const member of iface.members) {
          if (ts.isPropertySignature(member)) ownSignatures.push(member);
        }
      }
    } else if (ts.isIntersectionTypeNode(typeNode)) {
      for (const part of typeNode.types) inspectTypeNode(part);
    } else if (ts.isTypeLiteralNode(typeNode)) {
      for (const member of typeNode.members) {
        if (ts.isPropertySignature(member)) ownSignatures.push(member);
      }
    }
  }

  inspectTypeNode(propsDecl.type);

  // 5. Merge extracted props in order: tv() variants -> own interface/literal members -> documented $props() defaults
  const rowMap = new Map<string, PropRow>();

  for (const ident of referencedTypeof) {
    const variants = tvDefs.get(ident);
    if (!variants) continue;
    for (const v of variants) {
      const row: PropRow = {
        name: v.name,
        ...(subComponentName ? { component: subComponentName } : {}),
        type: v.type,
        ...((destructuredDefaults.get(v.name) ?? v.default)
          ? { default: destructuredDefaults.get(v.name) ?? v.default }
          : {}),
        description: v.description,
      };
      rowMap.set(v.name, row);
    }
  }

  for (const sig of ownSignatures) {
    const name = unquoteKey(sig.name.getText(instanceSf));
    const jsdoc = parseLeadingJsDoc(instanceCode, sig);
    if (name === "children" && !jsdoc) continue;

    const existing = rowMap.get(name);
    const typeText = sig.type ? normalizeType(sig.type.getText(instanceSf)) : "unknown";
    const defaultVal = jsdoc?.defaultTag ?? destructuredDefaults.get(name) ?? existing?.default;
    const row: PropRow = {
      name,
      ...(subComponentName ? { component: subComponentName } : {}),
      type: jsdoc?.typeTag ?? typeText,
      ...(!sig.questionToken ? { required: true } : {}),
      ...(defaultVal ? { default: defaultVal } : {}),
      description: jsdoc?.description || existing?.description || "",
    };
    rowMap.set(name, row);
  }

  for (const binding of documentedBindings) {
    const existing = rowMap.get(binding.name);
    const defaultVal = binding.jsdoc.defaultTag ?? binding.defaultExpr ?? existing?.default;
    const typeText =
      binding.jsdoc.typeTag ??
      existing?.type ??
      (binding.defaultExpr ? inferTypeFromDefault(binding.defaultExpr) : "unknown");
    rowMap.set(binding.name, {
      name: binding.name,
      ...(subComponentName ? { component: subComponentName } : {}),
      type: typeText,
      ...(existing?.required ? { required: true } : {}),
      ...(defaultVal ? { default: defaultVal } : {}),
      description: binding.jsdoc.description || existing?.description || "",
    });
  }

  return [...rowMap.values()];
}

function buildImportCode(
  componentDir: string,
  dirSlug: string,
  matchingSvelteFiles: Set<string>,
  multiSlugDir: boolean,
): string {
  const indexPath = join(componentDir, "index.ts");
  if (!existsSync(indexPath)) {
    throw new Error(`Missing index.ts in ${componentDir}`);
  }
  const code = readFileSync(indexPath, "utf8");
  const sf = ts.createSourceFile(indexPath, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  const valueExports: string[] = [];
  const typeExports: string[] = [];

  for (const stmt of sf.statements) {
    if (
      !ts.isExportDeclaration(stmt) ||
      !stmt.exportClause ||
      !ts.isNamedExports(stmt.exportClause)
    ) {
      continue;
    }
    const spec =
      stmt.moduleSpecifier && ts.isStringLiteral(stmt.moduleSpecifier)
        ? stmt.moduleSpecifier.text
        : "";
    const isSvelteExport = spec.endsWith(".svelte");
    const svelteBasename = isSvelteExport ? basename(spec) : "";
    const isVariantsHelper = spec === "./variants.js" || spec === "./variants.ts";

    if (isVariantsHelper) continue;
    if (isSvelteExport && multiSlugDir && !matchingSvelteFiles.has(svelteBasename)) continue;

    for (const el of stmt.exportClause.elements) {
      const exportedName = el.name.text;
      if (stmt.isTypeOnly || el.isTypeOnly) {
        typeExports.push(`type ${exportedName}`);
      } else {
        valueExports.push(exportedName);
      }
    }
  }

  // Sort Svelte component names before lowercase helpers (e.g. Toaster before toast), then types
  const upperValues = valueExports.filter((n) => /^[A-Z]/.test(n)).sort();
  const lowerValues = valueExports.filter((n) => !/^[A-Z]/.test(n)).sort();
  const sortedTypes = typeExports.sort();
  const allSpecifiers = [...upperValues, ...lowerValues, ...sortedTypes];

  return `import { ${allSpecifiers.join(", ")} } from "@mkx419/rize-ui/${dirSlug}";`;
}

function discoverDemos(slug: string): GeneratedDemoDef[] {
  const dir = join(DEMOS_DIR, slug);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return [];

  const entries: Array<GeneratedDemoDef & { order: number; file: string }> = [];
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith(".svelte")) continue;
    const raw = readFileSync(join(dir, file), "utf8");
    const ast = parse(raw, { modern: true });
    let title: string | undefined;
    let description: string | undefined;
    let order = file === "basic.svelte" ? 0 : 99;

    for (const node of ast.fragment.nodes) {
      if (node.type === "Comment") {
        const text = node.data.trim();
        if (text.startsWith("@demo")) {
          for (const line of text
            .replace(/^@demo\b/, "")
            .trim()
            .split(/\r?\n/)) {
            const trimmed = line.trim();
            if (trimmed.startsWith("title:")) {
              title = trimmed.slice("title:".length).trim();
            } else if (trimmed.startsWith("description:")) {
              description = trimmed.slice("description:".length).trim();
            } else if (trimmed.startsWith("order:")) {
              const parsed = Number.parseInt(trimmed.slice("order:".length).trim(), 10);
              if (!Number.isNaN(parsed)) order = parsed;
            }
          }
          break;
        }
      } else if (node.type === "Text" && !node.data.trim()) {
        continue;
      } else {
        break;
      }
    }

    const stem = basename(file, ".svelte");
    entries.push({
      name: `${slug}/${stem}`,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      order,
      file,
    });
  }

  entries.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));
  return entries.map(({ name, title, description }) => ({
    name,
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
  }));
}

export function buildGeneratedComponents(): GeneratedComponentDoc[] {
  interface ScannedFile {
    dirName: string;
    dirPath: string;
    fileName: string;
    absPath: string;
    meta: ParsedComponentMeta;
  }

  const bySlug = new Map<string, ScannedFile[]>();
  const slugsPerDir = new Map<string, Set<string>>();

  for (const dirName of readdirSync(LIB_COMPONENTS_DIR).sort()) {
    const dirPath = join(LIB_COMPONENTS_DIR, dirName);
    if (!statSync(dirPath).isDirectory()) continue;

    for (const fileName of readdirSync(dirPath).sort()) {
      if (!fileName.endsWith(".svelte")) continue;
      const absPath = join(dirPath, fileName);
      const raw = readFileSync(absPath, "utf8");
      const { meta } = parseComponentComment(raw);
      if (!meta?.slug) continue;

      if (!bySlug.has(meta.slug)) bySlug.set(meta.slug, []);
      bySlug.get(meta.slug)!.push({ dirName, dirPath, fileName, absPath, meta });

      if (!slugsPerDir.has(dirName)) slugsPerDir.set(dirName, new Set());
      slugsPerDir.get(dirName)!.add(meta.slug);
    }
  }

  const docs: GeneratedComponentDoc[] = [];

  for (const [slug, files] of bySlug) {
    const primaries = files.filter((f) => Boolean(f.meta.category));
    if (primaries.length === 0) continue;
    if (primaries.length > 1) {
      throw new Error(
        `Multiple primary @component Category declarations found for slug "${slug}": ${primaries.map((p) => p.fileName).join(", ")}`,
      );
    }

    const primary = primaries[0]!;
    const subFiles = files
      .filter((f) => f !== primary)
      .sort((a, b) => a.fileName.localeCompare(b.fileName));

    const props: PropRow[] = [
      ...extractPropsFromSvelte(primary.absPath, primary.dirPath),
      ...subFiles.flatMap((sub) =>
        extractPropsFromSvelte(sub.absPath, sub.dirPath, sub.meta.componentName),
      ),
    ];

    const matchingSvelteFiles = new Set(files.map((f) => f.fileName));
    const multiSlugDir = (slugsPerDir.get(primary.dirName)?.size ?? 0) > 1;
    const importCode = buildImportCode(
      primary.dirPath,
      primary.dirName,
      matchingSvelteFiles,
      multiSlugDir,
    );

    docs.push({
      slug,
      name: primary.meta.title ?? primary.meta.componentName,
      category: primary.meta.category!,
      summary: primary.meta.summary,
      importCode,
      ...(primary.meta.uiSdkSlug ? { uiSdkSlug: primary.meta.uiSdkSlug } : {}),
      demos: discoverDemos(slug),
      props,
    });
  }

  const categoryOrder = new Map(COMPONENT_CATEGORIES.map((c, idx) => [c, idx]));
  docs.sort(
    (a, b) =>
      (categoryOrder.get(a.category) ?? 99) - (categoryOrder.get(b.category) ?? 99) ||
      a.slug.localeCompare(b.slug),
  );

  return docs;
}

export function buildGeneratedComponentsJson(): string {
  return `${JSON.stringify(buildGeneratedComponents(), null, 2)}\n`;
}
