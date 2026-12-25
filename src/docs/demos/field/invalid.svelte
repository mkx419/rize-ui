<!--
@demo
title: エラー状態
order: 2
-->

<script lang="ts">
  import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
  } from "#lib/components/field/index.ts";
  import { Input } from "#lib/components/input/index.ts";
</script>

<div class="max-w-md">
  <Field name="email" invalid>
    <FieldLabel requirement="required">メールアドレス</FieldLabel>
    <Input type="email" defaultValue="invalid-address" required />
    <FieldDescription>ログインや通知メールの送信に使用します。</FieldDescription>
    <FieldError match>正しいメールアドレス形式で入力してください。</FieldError>
  </Field>
</div>
