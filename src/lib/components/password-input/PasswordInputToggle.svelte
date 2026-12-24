<!--
@component
`PasswordInputToggle` — 表示／非表示トグルを内蔵したパスワード入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/password-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-passwordinput--default
-->

<script module lang="ts">
  const BASE_CLASS =
    "inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-xs " +
    "text-neutral-fg-muted transition-colors " +
    "hover:bg-neutral-bg-subtle hover:text-neutral-fg " +
    "data-disabled:pointer-events-none data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import Eye from "@lucide/svelte/icons/eye";
  import EyeOff from "@lucide/svelte/icons/eye-off";
  import { PasswordInputToggle as UiPasswordInputToggle } from "@ui-sdk/svelte/password-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiPasswordInputToggle> = $props();
</script>

<UiPasswordInputToggle
  aria-label="パスワードを表示"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else if state.visible}
      <EyeOff aria-hidden="true" class="size-4" />
    {:else}
      <Eye aria-hidden="true" class="size-4" />
    {/if}
  {/snippet}
</UiPasswordInputToggle>
