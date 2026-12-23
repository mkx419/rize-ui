<script module lang="ts">
  const BASE_CLASS = "flex min-h-10 w-full items-center gap-1.5 rounded-md border border-neutral-border-strong bg-neutral-bg px-3 text-ui text-neutral-fg transition-colors hover:border-neutral-fg has-[input:focus-visible]:border-primary-border has-[input:focus-visible]:outline-[2.5px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus-ring has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-neutral-bg data-invalid:border-danger-border data-disabled:cursor-not-allowed data-disabled:bg-neutral-bg-subtle data-disabled:opacity-60";
</script>

<script lang="ts">
  import { PasswordInput as UiPasswordInput } from "@ui-sdk/svelte/password-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    visible = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiPasswordInput> = $props();
</script>

<UiPasswordInput
  bind:value
  bind:visible
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
