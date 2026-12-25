<!--
@demo
title: ヘッダー・行番号・コピー付き
-->

<script lang="ts">
  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import { toast } from "#lib/components/toast/index.ts";

  const closeScript = "</" + "script>";
  const code = `<script lang="ts">
  import { Button } from "@mkx419/rize-ui/button";
${closeScript}

<Button variant="primary">保存する</Button>`;
</script>

<CodeBlock
  title="src/routes/+page.svelte"
  {code}
  lang="svelte"
  showLang
  showLineNumbers
  onCopy={() => toast.success("コードをコピーしました")}
/>
