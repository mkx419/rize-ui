<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import Copy from "@lucide/svelte/icons/copy";

  import { toast } from "#lib/components/toast/index.ts";
  import { copyToClipboard } from "#lib/internal/clipboard.js";
  import tokens from "../../docs/generated/tokens.json";

  let copiedKey = $state<string | null>(null);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    return () => {
      if (copyTimer !== undefined) clearTimeout(copyTimer);
    };
  });

  async function copyHex(key: string, hex: string) {
    if (!(await copyToClipboard(hex))) return;
    copiedKey = key;
    toast(`${hex} をコピーしました`);
    if (copyTimer !== undefined) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copiedKey = null;
    }, 1600);
  }
</script>

<div class="flex flex-col gap-10">
  <header class="flex flex-col gap-2 border-b border-neutral-border pb-6">
    <span class="font-mono text-caption text-neutral-fg-muted">Foundations</span>
    <h1 class="text-display font-bold text-neutral-fg">Color System</h1>
    <p class="text-body text-neutral-fg-muted">
      すべてのカラートークンは OKLCH の知覚均等性と APCA-W3 のコントラスト基準（Lc 値）に基づいて設計し、元データから Tailwind CSS 定義と sRGB Hex 値を自動生成しています。PowerPoint や Figma などの資料作成にもそのまま転用できるよう、各トークンの Hex 値をワンクリックでコピーできます。
    </p>
  </header>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">セマンティックトークン一覧（Hex コピー対応）</h2>
      <p class="text-ui text-neutral-fg-muted">
        各トークンの Light / Dark それぞれの Hex 値ボタンをクリックするとクリップボードへコピーします。
      </p>
    </div>

    <div class="overflow-x-auto rounded-sm border border-neutral-border bg-neutral-bg-elevated">
      <table class="w-full border-collapse text-start text-ui">
        <thead class="border-b border-neutral-border bg-neutral-bg-subtle text-caption text-neutral-fg-muted">
          <tr>
            <th class="px-4 py-2.5 text-start font-bold">トークン</th>
            <th class="px-4 py-2.5 text-start font-bold">用途</th>
            <th class="px-4 py-2.5 text-start font-bold">Light (Hex)</th>
            <th class="px-4 py-2.5 text-start font-bold">Dark (Hex)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-border">
          {#each tokens.palette as item (item.token)}
            <tr>
              <td class="px-4 py-2.5 whitespace-nowrap">
                <div class="flex items-center gap-2.5">
                  <span
                    class="inline-block size-5 shrink-0 rounded-xs border {item.swatchClass}"
                    aria-hidden="true"
                  ></span>
                  <code class="font-mono text-caption font-medium text-neutral-fg">
                    {item.token}
                  </code>
                </div>
              </td>
              <td class="px-4 py-2.5 text-caption text-neutral-fg-muted">
                {item.role}
              </td>
              <td class="px-4 py-2.5 whitespace-nowrap">
                <button
                  type="button"
                  onclick={() => copyHex(`${item.token}:light`, item.lightHex)}
                  class="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-neutral-border bg-neutral-bg px-2 py-1 font-mono text-caption text-neutral-fg transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
                  title="Light の Hex 値をコピー"
                >
                  <span
                    class="inline-block size-3 rounded-xs border border-neutral-border"
                    style="background-color: {item.lightHex}"
                    aria-hidden="true"
                  ></span>
                  <span>{item.lightHex}</span>
                  {#if copiedKey === `${item.token}:light`}
                    <Check aria-hidden="true" class="size-3 text-success-fg" />
                  {:else}
                    <Copy aria-hidden="true" class="size-3 text-neutral-fg-muted" />
                  {/if}
                </button>
              </td>
              <td class="px-4 py-2.5 whitespace-nowrap">
                <button
                  type="button"
                  onclick={() => copyHex(`${item.token}:dark`, item.darkHex)}
                  class="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-neutral-border bg-neutral-bg px-2 py-1 font-mono text-caption text-neutral-fg transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
                  title="Dark の Hex 値をコピー"
                >
                  <span
                    class="inline-block size-3 rounded-xs border border-neutral-border"
                    style="background-color: {item.darkHex}"
                    aria-hidden="true"
                  ></span>
                  <span>{item.darkHex}</span>
                  {#if copiedKey === `${item.token}:dark`}
                    <Check aria-hidden="true" class="size-3 text-success-fg" />
                  {:else}
                    <Copy aria-hidden="true" class="size-3 text-neutral-fg-muted" />
                  {/if}
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">チャートカラー（グラフ・スライド用）</h2>
      <p class="text-ui text-neutral-fg-muted">
        色覚多様性に配慮した 8 色のカテゴリカルパレットです。グラフ作成や PowerPoint の図表にそのままコピペして使えます。
      </p>
    </div>

    <div class="grid grid-cols-2 gap-3 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-5 sm:grid-cols-4">
      {#each tokens.charts as c (c.token)}
        <button
          type="button"
          onclick={() => copyHex(`chart:${c.token}`, c.lightHex)}
          class="flex cursor-pointer flex-col gap-2 rounded-xs border border-neutral-border bg-neutral-bg p-2.5 text-start transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
        >
          <div class="h-10 w-full rounded-xs {c.cls}"></div>
          <div class="flex items-center justify-between gap-1">
            <span class="font-mono text-caption font-medium text-neutral-fg">{c.token}</span>
            {#if copiedKey === `chart:${c.token}`}
              <Check aria-hidden="true" class="size-3.5 text-success-fg" />
            {:else}
              <Copy aria-hidden="true" class="size-3.5 text-neutral-fg-muted" />
            {/if}
          </div>
          <span class="font-mono text-caption text-neutral-fg-muted">{c.lightHex}</span>
        </button>
      {/each}
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">コントラスト検証ペア（APCA-W3）</h2>
      <p class="text-ui text-neutral-fg-muted">
        ヘッダーのテーマ切替でライト／ダーク双方の視認性を確認できます。すべての前景・背景ペアは <code class="font-mono">colorjs.io</code> で自動検証しています。
      </p>
    </div>

    <div class="flex flex-col gap-3">
      {#each tokens.contrastPairs as item (item.name)}
        <div class="flex flex-col gap-2.5 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-ui font-bold text-neutral-fg">{item.name}</span>
            <span class="font-mono text-caption text-neutral-fg-muted">
              目標 {item.target} · Light {item.lightLcFormatted} / Dark {item.darkLcFormatted}
            </span>
          </div>
          <div class="rounded-xs border px-4 py-3 text-ui font-bold {item.boxClass}">
            {item.sample}
          </div>
          <p class="font-mono text-caption text-neutral-fg-muted">
            Light: {item.lightHexPair} · Dark: {item.darkHexPair}
          </p>
        </div>
      {/each}
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">境界線・フォーカスリング</h2>
      <p class="text-ui text-neutral-fg-muted">
        操作可能なコントロールの枠線は <code class="font-mono">neutral-border-strong</code>（|Lc| ≥ 45）、キーボードフォーカスは 2px の背景抜き＋2.5px のアウトラインで視認性を確保します。
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-4 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-6">
      <div class="rounded-xs border-2 border-neutral-border-strong px-4 py-2 text-ui">
        Control Border (border-strong)
      </div>
      <div class="rounded-xs bg-primary-solid px-4 py-2 text-ui font-bold text-primary-on-solid outline-[2.5px] outline-offset-2 outline-focus-ring ring-2 ring-neutral-bg">
        Focus Ring プレビュー
      </div>
    </div>
  </section>
</div>
