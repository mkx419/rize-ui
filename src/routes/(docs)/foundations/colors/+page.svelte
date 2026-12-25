<script lang="ts">
  import BestPractices from "../../../../docs/BestPractices.svelte";
  import { BEST_PRACTICES } from "../../../../docs/best-practices.js";
  import ColorSystem from "../../../../docs/foundations/ColorSystem.svelte";
</script>

<svelte:head>
  <title>Color System — rize-ui</title>
</svelte:head>

<ColorSystem />
<BestPractices practice={BEST_PRACTICES.colors} />
