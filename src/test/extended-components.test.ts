import { createAgent } from "@ui-sdk/svelte/agent";
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vite-plus/test";

import ExtendedFixture from "./ExtendedFixture.svelte";

let mounted: Record<string, unknown> | undefined;
let host: HTMLDivElement | undefined;

function renderFixture() {
  host = document.createElement("div");
  document.body.append(host);
  mounted = mount(ExtendedFixture, { target: host });
  flushSync();
  return host;
}

afterEach(async () => {
  if (mounted) {
    await unmount(mounted);
    mounted = undefined;
  }
  host?.remove();
  host = undefined;
});

describe("extended rize-ui components", () => {
  const agent = createAgent();

  it("mounts all extended components with expected ARIA semantics and slots", () => {
    const root = renderFixture();

    expect(root.querySelector("[data-slot='meter']")).toBeTruthy();
    expect(root.querySelector("[role='meter'][aria-valuenow='72']")).toBeTruthy();
    expect(root.querySelector("[data-slot='aspect-ratio']")).toBeTruthy();
    expect(root.querySelector("[data-slot='code-block']")).toBeTruthy();
    expect(root.querySelector("[data-slot='code-block-copy']")).toBeTruthy();
    expect(root.querySelector("[data-slot='empty']")).toBeTruthy();
    expect(root.querySelector("[data-slot='kbd']")).toBeTruthy();
    expect(root.querySelector("[data-slot='skeleton']")).toBeTruthy();
    expect(root.querySelector("[data-slot='spinner'][role='status']")).toBeTruthy();
    expect(root.querySelector("[data-slot='timeline']")).toBeTruthy();
    expect(root.querySelector("[role='toolbar'][aria-label='書式ツールバー']")).toBeTruthy();
    expect(
      root.querySelector("[data-slot='button-group'][role='group'][aria-label='表示期間']"),
    ).toBeTruthy();
    expect(root.querySelector("[role='tree'][aria-label='ファイル一覧']")).toBeTruthy();

    const snapshot = agent.snapshot();
    const labels = snapshot.map((entry) => entry.label);
    expect(labels).toContain("詳細を表示");
    expect(labels).toContain("都道府県");
    expect(labels).toContain("通知方法");
    expect(labels).toContain("満足度評価");
    expect(labels).toContain("セットアップ手順");
  });

  it("toggles collapsible, advances stepper, increments number input, and reveals password", () => {
    const root = renderFixture();

    // Collapsible
    const trigger = root.querySelector<HTMLButtonElement>("[data-slot='collapsible-trigger']");
    expect(trigger?.getAttribute("aria-expanded")).toBe("false");
    trigger?.click();
    flushSync();
    expect(trigger?.getAttribute("aria-expanded")).toBe("true");
    expect(root.textContent).toContain("展開された詳細テキスト");

    // Stepper
    expect(root.textContent).toContain("ステップ1の内容");
    const nextBtn = root.querySelector<HTMLButtonElement>("[data-slot='stepper-next']");
    nextBtn?.click();
    flushSync();
    expect(root.textContent).toContain("ステップ2の内容");

    // NumberInput
    const incBtn = root.querySelector<HTMLButtonElement>("[data-slot='number-input-increment']");
    incBtn?.click();
    flushSync();
    expect(root.querySelector("[data-testid='quantity']")?.textContent).toBe("4");

    // PasswordInput toggle
    const pwInput = root.querySelector<HTMLInputElement>("input[aria-label='パスワード']");
    const pwToggle = root.querySelector<HTMLButtonElement>("[data-slot='password-input-toggle']");
    expect(pwInput?.type).toBe("password");
    pwToggle?.click();
    flushSync();
    expect(pwInput?.type).toBe("text");

    // Listbox selection
    const smsOption = Array.from(root.querySelectorAll<HTMLElement>("[role='option']")).find(
      (el) => el.textContent?.trim() === "SMS",
    );
    smsOption?.click();
    flushSync();
    expect(root.querySelector("[data-testid='channel']")?.textContent).toBe("sms");
  });

  it("allows an agent to interact with extended primitives", async () => {
    const root = renderFixture();

    const result = await agent.act({
      steps: [
        { ref: "通知方法", action: "setValue", args: ["SMS"] },
        { ref: "満足度評価", action: "setValue", args: [5] },
      ],
    });
    expect(result.ok, result.error?.message).toBe(true);
    flushSync();

    expect(root.querySelector("[data-testid='channel']")?.textContent).toBe("sms");
  });
});
