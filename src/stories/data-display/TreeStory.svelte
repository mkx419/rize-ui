<script lang="ts">
  import {
    Tree,
    TreeGroup,
    TreeItem,
    TreeItemLabel,
  } from "#lib/components/tree/index.ts";

  let value = $state<string | null>("button");
</script>

<div class="flex max-w-sm flex-col gap-3">
  <Tree
    aria-label="プロジェクト構成"
    defaultExpanded={["src", "components"]}
    bind:value
  >
    <TreeItem value="src">
      <TreeItemLabel>src</TreeItemLabel>
      <TreeGroup>
        <TreeItem value="components">
          <TreeItemLabel>components</TreeItemLabel>
          <TreeGroup>
            <TreeItem value="button">
              <TreeItemLabel>Button.svelte</TreeItemLabel>
            </TreeItem>
            <TreeItem value="dialog">
              <TreeItemLabel>Dialog.svelte</TreeItemLabel>
            </TreeItem>
            <TreeItem value="select">
              <TreeItemLabel>Select.svelte</TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="styles">
          <TreeItemLabel>styles.css</TreeItemLabel>
        </TreeItem>
      </TreeGroup>
    </TreeItem>
    <TreeItem value="package">
      <TreeItemLabel>package.json</TreeItemLabel>
    </TreeItem>
  </Tree>
  <p class="text-caption text-neutral-fg-muted">
    選択中: {value ?? "なし"}
  </p>
</div>
