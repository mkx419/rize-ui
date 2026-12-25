<script lang="ts">
  import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
  } from "#lib/components/field/index.ts";
  import { Input } from "#lib/components/input/index.ts";

  interface Props {
    mode?: "default" | "invalid" | "fieldset";
    requirement?: "required" | "optional";
    disabled?: boolean;
  }

  let { mode = "default", requirement = "required", disabled = false }: Props = $props();
</script>

<div class="max-w-md">
  {#if mode === "fieldset"}
    <FieldSet {disabled}>
      <FieldLegend>配送先住所</FieldLegend>
      <FieldDescription>商品の配送先住所を入力してください。</FieldDescription>
      <FieldGroup>
        <Field name="postal">
          <FieldLabel requirement="required">郵便番号</FieldLabel>
          <Input placeholder="100-0001" required />
        </Field>
        <Field name="address">
          <FieldLabel requirement="required">都道府県・市区町村</FieldLabel>
          <Input placeholder="東京都渋谷区..." required />
        </Field>
      </FieldGroup>
    </FieldSet>
  {:else if mode === "invalid"}
    <Field name="email" invalid {disabled}>
      <FieldLabel {requirement}>メールアドレス</FieldLabel>
      <Input type="email" defaultValue="invalid-address" required />
      <FieldDescription>ログインや通知メールの送信に使用します。</FieldDescription>
      <FieldError match>正しいメールアドレス形式で入力してください。</FieldError>
    </Field>
  {:else}
    <div class="flex flex-col gap-5">
      <Field name="username" {disabled}>
        <FieldLabel {requirement}>表示名</FieldLabel>
        <Input placeholder="例：山田 太郎" required={requirement === "required"} />
        <FieldDescription>チームメンバーに表示される名前を入力してください。</FieldDescription>
        <FieldError />
      </Field>
      <Field name="nickname" {disabled}>
        <FieldLabel requirement="optional">ひとことメモ</FieldLabel>
        <Input placeholder="任意入力のサンプル" />
      </Field>
    </div>
  {/if}
</div>
