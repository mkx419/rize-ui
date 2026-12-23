<script lang="ts">
  import favicon from "./favicon.svg";
  import Head from "#lib/components/head/index.ts";
  import { Toaster } from "#lib/components/toast/index.ts";
  import type { LayoutProps } from "./$types";
  import "./layout.css";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Head />

{@render children()}
<Toaster />
