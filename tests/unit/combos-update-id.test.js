import { beforeEach, describe, expect, it, vi } from "vitest";
import { PUT } from "@/app/api/combos/[id]/route.js";
import { getComboByName, updateCombo } from "@/lib/localDb";
import { resetComboRotation } from "open-sse/services/combo.js";

vi.mock("@/lib/localDb", () => ({
  getComboByName: vi.fn(),
  getComboById: vi.fn(async () => ({ name: "shared" })),
  updateCombo: vi.fn(async (id, body) => ({ id, ...body })),
}));
vi.mock("open-sse/services/combo.js", () => ({ resetComboRotation: vi.fn() }));

const body = { name: "shared", models: ["second", "first"] };
const save = (id) => PUT({ json: async () => body }, { params: Promise.resolve({ id }) });

describe("combo name uniqueness on edit", () => {
  beforeEach(() => vi.clearAllMocks());

  it.each([5, "5", "a-b-c"])("accepts an unchanged name for ID %j", async (id) => {
    getComboByName.mockResolvedValueOnce({ id });
    const response = await save(String(id));
    expect(response.status).toBe(200);
    expect(updateCombo).toHaveBeenCalledWith(String(id), body);
    expect(resetComboRotation).toHaveBeenCalledWith(body.name);
  });

  it.each(["05", "6", "5a"])("does not allow a different ID %s to take the name", async (id) => {
    getComboByName.mockResolvedValueOnce({ id: 5 });
    const response = await save(id);
    expect(response.status).toBe(400);
    expect(updateCombo).not.toHaveBeenCalled();
    expect(resetComboRotation).not.toHaveBeenCalled();
  });
});
