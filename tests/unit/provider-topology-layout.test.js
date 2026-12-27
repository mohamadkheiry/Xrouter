import { describe, expect, it } from "vitest";
import {
  getTopologyLayout,
  PROVIDER_SIZE,
  ROUTER_SIZE,
} from "@/app/(dashboard)/dashboard/usage/components/providerTopologyLayout.js";

function bounds({ x, y }, size) {
  return { left: x, right: x + size.width, top: y, bottom: y + size.height };
}

function separated(a, b, gap) {
  return a.right + gap <= b.left || b.right + gap <= a.left ||
    a.bottom + gap <= b.top || b.bottom + gap <= a.top;
}

describe("provider topology", () => {
  // Equal-angle placement previously overlapped 186×54 cards at 13, 15 and 19 providers.
  it.each([0, 1, 2, 3, 4, 5, 6, 9, 13, 15, 19, 20, 32, 64, 100])(
    "keeps %i providers clear of one another and the router",
    (count) => {
      const { router, providers } = getTopologyLayout(count);
      expect(router).toEqual({ x: -ROUTER_SIZE.width / 2, y: -ROUTER_SIZE.height / 2 });
      expect(providers).toHaveLength(count);
      const cards = [bounds(router, ROUTER_SIZE)];
      for (const { position } of providers) {
        const card = bounds(position, PROVIDER_SIZE);
        expect(cards.every((other) => separated(card, other, 20))).toBe(true);
        cards.push(card);
      }
    }
  );

  it("uses inward-facing handles with an unobstructed path from each router port", () => {
    const { providers } = getTopologyLayout(32);
    const opposite = { left: "right", right: "left", top: "bottom", bottom: "top" };
    const cards = providers.map(({ position }) => bounds(position, PROVIDER_SIZE));
    providers.forEach(({ sourceHandle, targetHandle }, i) => {
      expect(targetHandle).toBe(opposite[sourceHandle]);
      const card = cards[i];
      const x = (card.left + card.right) / 2;
      const y = (card.top + card.bottom) / 2;
      const horizontal = sourceHandle === "left" || sourceHandle === "right";
      const targetX = horizontal ? card[targetHandle] : x;
      const targetY = horizontal ? y : card[targetHandle];
      // The facing Bézier handles keep the curve inside this rectangle.
      const corridor = {
        left: Math.min(0, targetX), right: Math.max(0, targetX),
        top: Math.min(0, targetY), bottom: Math.max(0, targetY),
      };
      expect(cards.every((other) => separated(corridor, other, 0))).toBe(true);
    });
  });
});
