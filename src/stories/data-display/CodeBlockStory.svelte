<script lang="ts">
  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import { toast } from "#lib/components/toast/index.ts";

  interface Props {
    mode?: "svelte" | "command";
    showLineNumbers?: boolean;
    showLang?: boolean;
    copyable?: boolean;
  }

  let {
    mode = "svelte",
    showLineNumbers = true,
    showLang = true,
    copyable = true,
  }: Props = $props();

  const closeScript = "</" + "script>";
  const svelteSample = `<script lang="ts">
  import { Button } from "@mkx419/rize-ui/button";
  import { DatePicker } from "@mkx419/rize-ui/date-picker";

  let date = $state<string | null>(null);
${closeScript}

<DatePicker inputLabel="予約日" showHint bind:value={date} />
<Button variant="solid" color="primary">
  申請する
</Button>`;

  const commandSample = `pnpm add @mkx419/rize-ui cn`;
</script>

<div class="max-w-2xl">
  {#if mode === "command"}
    <CodeBlock
      code={commandSample}
      lang="bash"
      {showLineNumbers}
      {showLang}
      {copyable}
      onCopy={() => toast("コマンドをコピーしました")}
    />
  {:else}
    <CodeBlock
      title="src/routes/+page.svelte"
      code={svelteSample}
      lang="svelte"
      {showLineNumbers}
      {showLang}
      {copyable}
      onCopy={() => toast.success("コードをコピーしました")}
    />
  {/if}
</div>
