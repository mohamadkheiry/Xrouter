const imageTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
const textExtensions = "txt md mdx csv tsv json jsonl yaml yml xml html css scss js mjs cjs jsx ts tsx py rs go java kt c cpp h cs rb php swift sh sql toml log diff patch".split(" ");
export const fileAccept = [...imageTypes, "application/pdf", "text/plain", ...textExtensions.map(ext => "." + ext)].join(",");
const MiB = 1024 * 1024;

export function fileKind(file) {
  if (imageTypes.includes(file.type)) return "image";
  if (file.type === "application/pdf" || (!file.type && /\.pdf$/i.test(file.name))) return "pdf";
  if (file.type === "text/plain" || textExtensions.some(ext => file.name.toLowerCase().endsWith("." + ext))) return "text";
  return null;
}

export function formatSize(size) {
  if (!Number.isFinite(size)) return "";
  if (size < 1024) return size + " B";
  return size < MiB ? Math.ceil(size / 1024) + " KB" : +(size / MiB).toFixed(1) + " MB";
}

export function planFiles(files, current) {
  let total = current.reduce((sum, item) => sum + item.size, 0);
  const accepted = [];
  const rejected = [];
  for (const file of files) {
    const kind = fileKind(file);
    let error;
    if (!kind) error = "Choose an image, PDF, text or code file.";
    else if (!file.size) error = "This file is empty.";
    else if (current.length + accepted.length >= 10) error = "Attach up to 10 files per message.";
    else if (kind === "text" && file.size > 512 * 1024) error = "Text files must be 512 KB or smaller.";
    else if (total + file.size > 10 * MiB) error = "Attachments must total 10 MB or less.";
    if (error) rejected.push({ name: file.name, error });
    else {
      accepted.push(file);
      total += file.size;
    }
  }
  return { accepted, rejected };
}

export async function readAttachment(file, id) {
  const kind = fileKind(file);
  const info = { id, kind, name: file.name, size: file.size, type: file.type };
  if (kind === "text") {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
    if (text.includes("\0")) throw new Error("Binary file");
    return { ...info, text };
  }
  if (!kind) throw new Error("Unsupported file");
  if (kind === "pdf") {
    if (!(await file.slice(0, 5).text()).startsWith("%PDF-")) throw new Error("Invalid PDF");
    info.type = "application/pdf";
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reader.onabort = () => reject(reader.error);
    reader.readAsDataURL(file.slice(0, file.size, info.type));
  });
  if (kind === "image") {
    const image = new Image();
    image.src = dataUrl;
    await image.decode();
  }
  return { ...info, dataUrl };
}

export function userContent(text, attachments = []) {
  if (!Array.isArray(attachments) || !attachments.length) return text;
  const content = text ? [{ type: "text", text }] : [];
  for (const item of attachments) {
    if (item?.kind === "text" && typeof item.text === "string") {
      content.push({ type: "text", text: "File: " + JSON.stringify(item.name) + "\n" + item.text });
    } else if (item?.kind === "pdf" && item.dataUrl) {
      content.push({ type: "file", file: { filename: item.name, file_data: item.dataUrl } });
    } else if (item?.dataUrl?.startsWith("data:image/")) {
      // Messages saved before the file picker update have no kind or size.
      content.push({ type: "image_url", image_url: { url: item.dataUrl } });
    }
  }
  return content.length ? content : text;
}
