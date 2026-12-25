const rawStoryModules = import.meta.glob<string>("../src/stories/**/*Story.svelte", {
  query: "?raw",
  import: "default",
  eager: true,
});

function toStoryFilePath(storyTitle: string): string | undefined {
  const [category, name] = storyTitle.split("/");
  if (!category || !name) return undefined;
  const dir = category.toLowerCase().replace(/\s+/g, "-");
  return `../src/stories/${dir}/${name}Story.svelte`;
}

export function rewriteStoryImports(source: string): string {
  return source
    .replaceAll(/["']#lib\/components\/([^/"']+)\/index\.(?:ts|js)["']/g, '"@mkx419/rize-ui/$1"')
    .replaceAll(/["']#lib\/index\.(?:ts|js)["']/g, '"@mkx419/rize-ui"')
    .trimEnd();
}

export function getStorySource(storyTitle?: string): string | undefined {
  if (!storyTitle) return undefined;
  const key = toStoryFilePath(storyTitle);
  if (!key) return undefined;
  const raw = rawStoryModules[key];
  if (!raw) return undefined;
  return rewriteStoryImports(raw);
}
