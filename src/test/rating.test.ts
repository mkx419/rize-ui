import { createAgent } from "@ui-sdk/svelte/agent";
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vite-plus/test";

import { Rating } from "#lib/components/rating/index.ts";

let mounted: Record<string, unknown> | undefined;
let host: HTMLDivElement | undefined;

afterEach(async () => {
  if (mounted) {
    await unmount(mounted);
    mounted = undefined;
  }
  host?.remove();
  host = undefined;
});

describe("Rating component", () => {
  it("supports 0.5-step selection via click and keyboard arrows", () => {
    host = document.createElement("div");
    document.body.append(host);

    let current: number | null = 3.5;
    mounted = mount(Rating, {
      target: host,
      props: {
        "aria-label": "評価",
        max: 5,
        step: 0.5,
        value: current,
        onValueChange: (next: number | null) => {
          current = next;
        },
      },
    });
    flushSync();

    const radios = Array.from(
      host.querySelectorAll<HTMLButtonElement>('[data-slot="rating-radio"]'),
    );
    expect(radios).toHaveLength(10);
    expect(radios[0]?.getAttribute("aria-label")).toBe("5段階中0.5");

    // Click 2.5 (5th radio, index 4)
    radios[4]?.click();
    flushSync();
    expect(current).toBe(2.5);

    // ArrowRight moves by 0.5 step to 3
    radios[4]?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    flushSync();
    expect(current).toBe(3);

    // ArrowLeft moves by 0.5 step back to 2.5
    radios[5]?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    flushSync();
    expect(current).toBe(2.5);
  });

  it("allows an agent to set a 0.5-step score", async () => {
    host = document.createElement("div");
    document.body.append(host);

    let current: number | null = 2;
    mounted = mount(Rating, {
      target: host,
      props: {
        "aria-label": "評価",
        max: 5,
        step: 0.5,
        value: current,
        onValueChange: (next: number | null) => {
          current = next;
        },
      },
    });
    flushSync();

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "評価", action: "setValue", args: [4.5] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    flushSync();
    expect(current).toBe(4.5);
  });
});
