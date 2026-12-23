<script lang="ts">
  import type { Snippet } from "svelte";

  import { Toaster } from "#lib/components/toast/index.ts";

  interface Props {
    theme?: "light" | "dark";
    children?: Snippet;
  }

  let { theme = "light", children }: Props = $props();

  $effect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = "ja";
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  });
</script>

<div class="min-h-screen bg-neutral-bg p-6 text-neutral-fg">
  {@render children?.()}
  <Toaster />
</div>
