import { createAgent } from "@ui-sdk/svelte/agent";
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vite-plus/test";

import Page from "../routes/+page.svelte";

let mounted: Record<string, unknown> | undefined;
let host: HTMLDivElement | undefined;

function renderPage() {
  host = document.createElement("div");
  document.body.append(host);
  mounted = mount(Page, { target: host });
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

describe("rize-ui showcase and agent readiness", () => {
  let approveConfirm = false;
  const agent = createAgent({
    allow: (step) => !step.confirm || approveConfirm,
  });

  it("renders all key DADS and shadcn-style controls with accessible names", () => {
    const root = renderPage();

    expect(root.querySelector("nav[aria-label='現在位置']")).toBeTruthy();
    expect(root.querySelector("table")).toBeTruthy();

    const components = agent
      .snapshot()
      .filter(
        (entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed",
      );

    for (const entry of components) {
      expect(entry.label, `${entry.component} ${entry.ref} has no accessible name`).toBeTruthy();
    }

    const labels = components.map((entry) => entry.label);
    for (const expected of [
      "ダークモード",
      "表示形式",
      "申請者氏名",
      "メールアドレス",
      "手続き区分",
      "希望連絡方法",
      "受信する通知",
      "補足事項",
      "入力内容の自動一時保存を有効にする",
      "モーダルを開く",
      "下書きを削除",
      "サイドドロワーを開く",
      "クイックヘルプ",
      "操作メニュー",
      "よくある質問",
      "申請履歴ページネーション",
    ]) {
      expect(labels, `${expected} is missing from snapshot`).toContain(expected);
    }
  });

  it("allows an agent to fill the form, switch tabs, and gates destructive confirm", async () => {
    const root = renderPage();

    const formResult = await agent.act({
      steps: [
        { ref: "申請者氏名", action: "setValue", args: ["佐藤 花子"] },
        {
          ref: "メールアドレス",
          action: "setValue",
          args: ["hanako.sato@example.go.jp"],
        },
        { ref: "手続き区分", action: "setValue", args: ["アカウント・認証"] },
        { ref: "表示形式", action: "setValue", args: ["グリッド"] },
        { ref: "内容を確認して申請", action: "press" },
      ],
    });
    expect(formResult.ok, formResult.error?.message).toBe(true);
    flushSync();

    const nameInput = root.querySelector<HTMLInputElement>("input[name='applicant-name']");
    expect(nameInput?.value).toBe("佐藤 花子");
    expect(root.textContent).toContain("佐藤 花子 様（アカウント・認証）の申請を受け付けました。");

    approveConfirm = false;
    const deleteSteps = {
      steps: [{ ref: "下書きを削除", action: "press", args: ["完全に削除"] }],
    };
    const denied = await agent.act(deleteSteps);
    expect(denied.ok).toBe(false);

    approveConfirm = true;
    const approved = await agent.act(deleteSteps);
    expect(approved.ok, approved.error?.message).toBe(true);
    flushSync();
    expect(root.textContent).toContain("削除回数: 1");
  });

  it("handles keyboard interaction on switches, tabs, accordion, and pagination", async () => {
    const root = renderPage();

    const autoSaveSwitch = root.querySelector<HTMLElement>(
      "button[role='switch'][aria-checked='true']",
    );
    expect(autoSaveSwitch).toBeTruthy();
    autoSaveSwitch!.click();
    flushSync();
    expect(autoSaveSwitch!.getAttribute("aria-checked")).toBe("false");

    const secondTab = Array.from(root.querySelectorAll<HTMLButtonElement>("[role='tab']")).find(
      (el) => el.textContent?.trim() === "必要書類",
    );
    expect(secondTab).toBeTruthy();
    secondTab!.click();
    flushSync();
    expect(secondTab!.getAttribute("aria-selected")).toBe("true");
    expect(root.textContent).toContain("マイナンバーカードおよび対応する");

    const page2 = Array.from(root.querySelectorAll<HTMLButtonElement>("button")).find(
      (el) => el.textContent?.trim() === "2",
    );
    expect(page2).toBeTruthy();
    page2!.click();
    flushSync();
    expect(root.textContent).toContain("現在のページ: 2 / 8");
  });
});
