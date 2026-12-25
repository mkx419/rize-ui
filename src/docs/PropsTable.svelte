<script lang="ts">
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "#lib/components/table/index.ts";

  import type { PropRow } from "./types.js";

  interface Props {
    title?: string;
    rows: PropRow[];
  }

  let { title = "Props", rows }: Props = $props();
</script>

<section class="flex flex-col gap-3">
  <h2 class="text-heading font-bold text-neutral-fg">{title}</h2>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Prop</TableHead>
        <TableHead>型</TableHead>
        <TableHead>デフォルト</TableHead>
        <TableHead>説明</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {#each rows as row (`${row.component ?? ""}.${row.name}`)}
        <TableRow>
          <TableCell class="font-mono text-caption font-bold text-primary-fg">
            {#if row.component}
              <span class="font-normal text-neutral-fg-muted">{row.component}.</span>
            {/if}
            {row.name}
            {#if row.required}
              <span class="ms-1 font-sans text-caption font-bold text-danger-fg">*</span>
            {/if}
          </TableCell>
          <TableCell class="font-mono text-caption text-neutral-fg">
            {row.type}
          </TableCell>
          <TableCell class="font-mono text-caption text-neutral-fg-muted">
            {row.default ?? "—"}
          </TableCell>
          <TableCell class="text-ui text-neutral-fg-muted">
            {row.description}
          </TableCell>
        </TableRow>
      {/each}
    </TableBody>
  </Table>
</section>
