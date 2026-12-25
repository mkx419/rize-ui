<!--
@demo
title: 必須・任意表示と補足文
order: 1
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

<div class="flex max-w-md flex-col gap-5">
  <Field name="username">
    <FieldLabel requirement="required">表示名</FieldLabel>
    <Input placeholder="例：山田 太郎" required />
    <FieldDescription>チームメンバーに表示される名前を入力してください。</FieldDescription>
    <FieldError />
  </Field>

  <Field name="memo">
    <FieldLabel requirement="optional">ひとことメモ</FieldLabel>
    <Input placeholder="任意入力" />
  </Field>
</div>
