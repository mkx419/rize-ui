<script lang="ts">
  import "./layout.css";
  import favicon from "./favicon.svg";
  import Head from "#lib/components/head/index.ts";
  import { Toaster } from "#lib/components/toast/index.ts";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Head />

{@render children()}
<Toaster />
