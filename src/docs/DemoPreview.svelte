<script module lang="ts">
  import type { Component } from "svelte";

  const demoComponents = import.meta.glob<{ default: Component }>("./demos/**/*.svelte", {
    eager: true,
  });

  const demoSources = import.meta.glob<string>("./demos/**/*.svelte", {
    query: "?raw",
    import: "default",
    eager: true,
  });

  function rewriteImports(source: string): string {
    return source
      .replace(/^<!--\r?\n@demo\r?\n[\s\S]*?\r?\n-->\r?\n+/, "")
      .replaceAll(
        /["']#lib\/components\/([^/"']+)\/index\.(?:ts|js)["']/g,
        '"@mkx419/rize-ui/$1"',
      )
      .replaceAll(/["']#lib\/index\.(?:ts|js)["']/g, '"@mkx419/rize-ui"')
      .trimEnd();
  }
</script>

<script lang="ts">
  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import { Tabs, TabsList, TabsPanel, TabsTab } from "#lib/components/tabs/index.ts";

  interface Props {
    name: string;
    title?: string;
    description?: string;
  }

  let { name, title, description }: Props = $props();

  const moduleKey = $derived(`./demos/${name}.svelte`);
  const DemoComponent = $derived(demoComponents[moduleKey]?.default);
  const code = $derived(
    demoSources[moduleKey] ? rewriteImports(demoSources[moduleKey]) : "",
  );
</script>

<section class="flex flex-col gap-2.5">
  {#if title || description}
    <div class="flex flex-col gap-1">
      {#if title}
        <h3 class="text-subhead font-bold text-neutral-fg">{title}</h3>
      {/if}
      {#if description}
        <p class="text-ui text-neutral-fg-muted">{description}</p>
      {/if}
    </div>
  {/if}

  <Tabs
    defaultValue="preview"
    class="gap-0 overflow-hidden rounded-sm border border-neutral-border bg-neutral-bg-elevated"
  >
    <TabsList aria-label={title ? `${title} の表示切替` : "表示切替"} variant="underline">
      <TabsTab value="preview">プレビュー</TabsTab>
      <TabsTab value="code">コード</TabsTab>
    </TabsList>

    <TabsPanel value="preview" class="p-6">
      {#if DemoComponent}
        <DemoComponent />
      {:else}
        <p class="text-ui text-danger-fg">デモ "{name}" が見つかりません。</p>
      {/if}
    </TabsPanel>

    <TabsPanel value="code" class="p-0">
      <CodeBlock
        {code}
        lang="svelte"
        showLineNumbers
        class="rounded-none border-0"
      />
    </TabsPanel>
  </Tabs>
</section>
