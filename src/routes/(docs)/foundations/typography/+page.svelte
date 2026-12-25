<script lang="ts">
  import BestPractices from "../../../../docs/BestPractices.svelte";
  import { BEST_PRACTICES } from "../../../../docs/best-practices.js";
  import Typography from "../../../../docs/foundations/Typography.svelte";
</script>

<svelte:head>
  <title>タイポグラフィ — rize-ui</title>
</svelte:head>

<Typography />
<BestPractices practice={BEST_PRACTICES.typography} />
