<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "#lib/components/password-input/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state("rize-design-2026");
</script>

<div class="flex max-w-sm flex-col gap-2">
  <Label for="story-password-input">パスワード</Label>
  <PasswordInput bind:value {disabled}>
    <PasswordInputControl
      id="story-password-input"
      placeholder="8文字以上の英数字"
    />
    <PasswordInputToggle />
  </PasswordInput>
</div>
