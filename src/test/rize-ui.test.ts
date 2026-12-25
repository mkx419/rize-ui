import { flushSync, mount, unmount, type Component } from "svelte";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import ShowcasePage from "../routes/showcase/+page.svelte";
import CustomBehaviorFixture from "./CustomBehaviorFixture.svelte";

const demoModules = import.meta.glob<{ default: Component }>("../docs/demos/**/*.svelte", {
  eager: true,
});

let mounted: Record<string, unknown> | undefined;
let host: HTMLDivElement | undefined;

function mountFixture(props: {
  onCodeCopy?: (code: string) => void;
  showDialogClose?: boolean;
  tabsVariant?: "underline" | "pill";
}) {
  host = document.createElement("div");
  document.body.append(host);
  mounted = mount(CustomBehaviorFixture, { target: host, props });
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
  vi.restoreAllMocks();
});

describe("rize-ui custom behaviors and wrapper defaults", () => {
  it("renders rize-ui standalone components and custom props correctly", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    const onCodeCopy = vi.fn();
    const root = mountFixture({
      onCodeCopy,
      showDialogClose: true,
      tabsVariant: "pill",
    });

    const dotBadge = root.querySelector('[data-testid="badge-dot"] [data-slot="badge"]');
    expect(dotBadge?.querySelector('span[aria-hidden="true"]')).toBeTruthy();
    const solidBadge = root.querySelector('[data-testid="badge-solid"] [data-slot="badge"]');
    expect(solidBadge?.querySelector('span[aria-hidden="true"]')).toBeNull();

    const copyBtn = root.querySelector<HTMLButtonElement>(
      '[data-testid="code-copyable"] [data-slot="code-block-copy"]',
    );
    expect(copyBtn).toBeTruthy();
    expect(
      root.querySelector('[data-testid="code-readonly"] [data-slot="code-block-copy"]'),
    ).toBeNull();
    copyBtn?.click();
    await vi.waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("const x = 1;");
      expect(onCodeCopy).toHaveBeenCalledWith("const x = 1;");
    });

    expect(root.querySelector('nav[aria-label="現在位置"]')).toBeTruthy();
    expect(
      root.querySelector('[data-slot="button-group"][role="group"][data-orientation="vertical"]'),
    ).toBeTruthy();
    expect(root.querySelector('[data-slot="spinner"][role="status"]')).toBeTruthy();

    const labels = Array.from(root.querySelectorAll('[data-slot="field-label"]'));
    expect(labels[0]?.textContent).toContain("必須");
    expect(labels[1]?.textContent).toContain("任意");

    const radios = root.querySelectorAll('[data-slot="rating-radio"]');
    expect(radios).toHaveLength(10);
    expect(radios[0]?.getAttribute("aria-label")).toBe("5段階中0.5");

    expect(root.querySelector('[data-slot="date-picker-input"]')?.getAttribute("aria-label")).toBe(
      "予約日",
    );
    expect(root.textContent).toContain("入力形式:");

    expect(
      document.body.querySelector('[data-slot="dialog-close"][aria-label="閉じる"]'),
    ).toBeTruthy();

    const tab = root.querySelector('[data-slot="tabs-tab"]');
    expect(tab?.className).toContain("rounded-xs");
  });

  it("hides DialogContent close button when showClose={false}", () => {
    mountFixture({ showDialogClose: false, tabsVariant: "underline" });
    expect(
      document.body.querySelector('[data-slot="dialog-close"][aria-label="閉じる"]'),
    ).toBeNull();
  });
});

describe("rize-ui strict-mode smoke mount", () => {
  it("mounts all single-source component demos and showcase page under __UI_SDK_STRICT__", async () => {
    const entries = Object.entries(demoModules);
    expect(entries.length).toBeGreaterThanOrEqual(63);

    for (const [path, mod] of entries) {
      const container = document.createElement("div");
      document.body.append(container);
      const instance = mount(mod.default, { target: container });
      flushSync();
      expect(container.childNodes.length, `${path} rendered empty`).toBeGreaterThan(0);
      await unmount(instance);
      container.remove();
    }

    const pageContainer = document.createElement("div");
    document.body.append(pageContainer);
    const pageInstance = mount(ShowcasePage, { target: pageContainer });
    flushSync();
    expect(pageContainer.querySelector("main")).toBeTruthy();
    await unmount(pageInstance);
    pageContainer.remove();
  });
});
