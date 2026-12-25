import { BEST_PRACTICES } from "../../docs/best-practices.js";
import { COMPONENTS_REGISTRY } from "../../docs/components-registry.js";
import tokens from "../../docs/generated/tokens.json";

export const prerender = true;

const demoSources = import.meta.glob<string>("../../docs/demos/**/*.svelte", {
  query: "?raw",
  import: "default",
  eager: true,
});

function rewriteImports(source: string): string {
  return source
    .replace(/^<!--\r?\n@demo\r?\n[\s\S]*?\r?\n-->\r?\n+/, "")
    .replaceAll(/["']#lib\/components\/([^/"']+)\/index\.(?:ts|js)["']/g, '"@mkx419/rize-ui/$1"')
    .replaceAll(/["']#lib\/index\.(?:ts|js)["']/g, '"@mkx419/rize-ui"')
    .trimEnd();
}

function renderBestPractices(key: string): string {
  const group = BEST_PRACTICES[key];
  if (!group) return "";
  return [
    ...group.do.map((item) => `- Do: ${item}`),
    ...group.dont.map((item) => `- Don't: ${item}`),
  ].join("\n");
}

function buildLlmsTxt(): string {
  const sections: string[] = [
    "# rize-ui",
    "",
    "> Accessible Svelte 5 + Tailwind CSS v4 component library built on @ui-sdk/svelte, inspired by shadcn/ui and Digital Agency Design System (DADS), with OKLCH + APCA-W3 color tokens and Japanese (ja-JP) defaults.",
    "",
    "## Install",
    "",
    "```bash",
    "pnpm add @mkx419/rize-ui cn",
    "```",
    "",
    "```css",
    '@import "@mkx419/rize-ui/styles.css";',
    "```",
    "",
    "## Design & Usage Best Practices",
    "",
  ];

  const practiceTitles: Record<string, string> = {
    colors: "Color System",
    typography: "Typography",
    button: "Button",
    rating: "Rating",
    badge: "Badge",
    "date-picker": "DatePicker",
  };

  for (const [key, title] of Object.entries(practiceTitles)) {
    sections.push(`### ${title}`, "", renderBestPractices(key), "");
  }

  sections.push(
    "## Design Tokens (Auto-generated)",
    "",
    "### Semantic Colors (Light / Dark Hex)",
    "",
    ...tokens.palette.map(
      (item) =>
        `- \`--${item.token}\` (${item.role}): Light \`${item.lightHex}\` / Dark \`${item.darkHex}\``,
    ),
    "",
    "### Typography Scale",
    "",
    ...tokens.typography.scales.map(
      (s) => `- \`${s.cls}\`: ${s.size}, lh ${s.lineHeight}, ls ${s.letterSpacing} — ${s.usage}`,
    ),
    "",
    `## Components (${COMPONENTS_REGISTRY.length})`,
    "",
  );

  for (const comp of COMPONENTS_REGISTRY) {
    sections.push(`### ${comp.name} (${comp.category})`, "", comp.summary, "");
    sections.push("```ts", comp.importCode, "```", "");
    if (comp.props && comp.props.length > 0) {
      sections.push(
        "Props:",
        ...comp.props.map((p) => {
          const propLabel = p.component ? `${p.component}.${p.name}` : p.name;
          const reqMark = p.required ? " (required)" : "";
          const defMark = p.default ? ` = \`${p.default}\`` : "";
          return `- \`${propLabel}\`: \`${p.type}\`${reqMark}${defMark} — ${p.description}`;
        }),
        "",
      );
    }
    for (const demo of comp.demos) {
      const raw = demoSources[`../../docs/demos/${demo.name}.svelte`];
      if (!raw) continue;
      if (demo.title) sections.push(`#### ${demo.title}`, "");
      sections.push("```svelte", rewriteImports(raw), "```", "");
    }
  }

  return `${sections.join("\n").trimEnd()}\n`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
    },
  });
}
