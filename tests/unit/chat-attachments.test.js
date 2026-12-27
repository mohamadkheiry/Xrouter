import { describe, expect, it } from "vitest";
import { formatSize, planFiles, readAttachment, userContent } from "../../src/app/(dashboard)/dashboard/basic-chat/attachments.js";

const file = (name, size = 100, type = "") => ({ name, size, type });

describe("Basic chat files", () => {
  it("keeps compatible files in order in a mixed selection", () => {
    const { accepted, rejected } = planFiles([
      file("a.png", 30, "image/png"), file("skip.zip"), file("index.TS"),
      file("طرح.pdf"), file("skip.svg", 123, "image/svg+xml"), file("blank.txt", 0),
    ], []);
    expect(accepted.map(f => f.name)).toEqual(["a.png", "index.TS", "طرح.pdf"]);
    expect(rejected.map(f => f.name)).toEqual(["skip.zip", "skip.svg", "blank.txt"]);
  });

  it("checks count and total across selections and skips oversize text files", () => {
    expect(planFiles([file("a.md"), file("b.md")], Array(9).fill(file("c.md"))).accepted).toHaveLength(1);
    expect(planFiles([file("a.pdf", 1024)], [file("b.pdf", 10 * 1024 * 1024)]).accepted).toHaveLength(0);
    expect(planFiles([file("large.log", 512 * 1024 + 1)], []).rejected).toHaveLength(1);
  });

  it("reads UTF-8 literally, preserves newlines and rejects binary payloads", async () => {
    const source = "سلام\n<script>test()</script>";
    const text = await readAttachment(new File([source], "hello.md"), "1");
    expect(userContent("", [text])).toEqual([{ type: "text", text: 'File: "hello.md"\n' + source }]);
    await expect(readAttachment(new File(["a\0b"], "a.md"), "2")).rejects.toThrow();
    await expect(readAttachment(new File(["oops"], "bad.pdf"), "3")).rejects.toThrow();
  });

  it("preserves old image messages and sends PDF bytes in a file block", () => {
    const image = "data:image/png;base64,abc";
    const pdf = "data:application/pdf;base64,xyz";
    expect(userContent("hello", [{ dataUrl: image }, { kind: "pdf", name: "x.pdf", dataUrl: pdf }])).toEqual([
      { type: "text", text: "hello" }, { type: "image_url", image_url: { url: image } },
      { type: "file", file: { filename: "x.pdf", file_data: pdf } },
    ]);
    expect(userContent("unchanged", [])).toBe("unchanged");
  });

  it("formats sizes without inventing metadata for old messages", () => {
    expect([undefined, 256, 2048, 1572864].map(formatSize)).toEqual(["", "256 B", "2 KB", "1.5 MB"]);
  });
});
