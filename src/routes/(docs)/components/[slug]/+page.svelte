<script lang="ts">
  import BestPractices from "../../../../docs/BestPractices.svelte";
  import { CATEGORY_LABELS } from "../../../../docs/components-registry.js";
  import DemoPreview from "../../../../docs/DemoPreview.svelte";
  import DocPageHeader from "../../../../docs/DocPageHeader.svelte";
  import PropsTable from "../../../../docs/PropsTable.svelte";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
  const doc = $derived(data.doc);
</script>

<svelte:head>
  <title>{doc.name} — rize-ui</title>
</svelte:head>

<DocPageHeader
  category={CATEGORY_LABELS[doc.category]}
  title={doc.name}
  description={doc.summary}
  importCode={doc.importCode}
  uiSdkSlug={doc.uiSdkSlug}
/>

{#each doc.demos as demo (demo.name)}
  <DemoPreview name={demo.name} title={demo.title} description={demo.description} />
{/each}

{#if doc.bestPractices}
  <BestPractices practice={doc.bestPractices} />
{/if}

{#if doc.props && doc.props.length > 0}
  <PropsTable rows={doc.props} />
{/if}
