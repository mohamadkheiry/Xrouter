"use client";

import { useEffect, useRef, useState } from "react";
import { formatSize } from "./attachments";

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="size-4">
      <path d="M5 5l10 10M5 15L15 5" />
    </svg>
  );
}

function fileLabel(item) {
  const ext = item.name?.match(/\.([a-z0-9]{1,8})$/i)?.[1];
  return (ext || item.type?.split("/")[1] || item.kind || "file").toUpperCase();
}

function FileIcon({ item }) {
  const label = fileLabel(item);
  const color = item.kind === "pdf" ? "bg-rose-600" : ["CSV", "TSV"].includes(label) ? "bg-emerald-700" : "bg-indigo-600";
  return (
    <span aria-hidden="true" className={'relative flex size-11 shrink-0 items-center justify-center rounded-xl text-white ' + color}>
      <svg viewBox="0 0 28 32" width="26" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M5 2h11l7 7v18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V5a3 3 0 0 1 2-3Z" opacity=".8"/>
        <path d="M16 2v7h7"/>
      </svg>
      <span dir="ltr" className={'absolute top-5 rounded px-0.5 text-[10px] font-bold leading-3 ' + color}>{label.slice(0, 5)}</span>
    </span>
  );
}

function FileDetails({ item }) {
  return (
    <div data-i18n-skip="" className="flex min-w-0 flex-col gap-0.5 text-start">
      <bdi dir="auto" className="truncate text-sm font-medium leading-5 text-text-main">{item.name}</bdi>
      <bdi dir="ltr" className="truncate text-xs leading-4 text-text-muted rtl:text-right">
        {[fileLabel(item), formatSize(item.size)].filter(Boolean).join(" · ")}
      </bdi>
    </div>
  );
}

function FilePreview({ item, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const image = item.dataUrl?.startsWith("data:image/");
  const download = item.kind === "text"
    ? "data:text/plain;charset=utf-8," + encodeURIComponent(item.text)
    : (image || item.dataUrl?.startsWith("data:application/pdf;")) ? item.dataUrl : null;

  return (
    <dialog
      ref={ref}
      aria-label="Preview"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,48rem)] overflow-hidden rounded-3xl border border-border bg-surface p-0 text-text-main shadow-xl backdrop:bg-black/60"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="flex items-center gap-2 border-b border-border p-3 ps-5">
          <div className="min-w-0 flex-1"><FileDetails item={item} /></div>
          {download && (
            <a href={download} download={item.name} aria-label="Download" title="Download" className="flex size-11 items-center justify-center rounded-full hover:bg-surface-2">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>
              </svg>
            </a>
          )}
          <button type="button" aria-label="Close" onClick={onClose} className="flex size-11 items-center justify-center rounded-full bg-surface-2 hover:bg-surface-3"><CloseIcon /></button>
        </div>
        <div className="min-h-0 overflow-auto bg-surface-2">
          {image ? (
            <img data-i18n-skip="" src={item.dataUrl} alt={item.name} className="mx-auto max-h-[70dvh] max-w-full object-contain" />
          ) : item.kind === "text" ? (
            <pre data-i18n-skip="" dir="auto" className="m-0 whitespace-pre-wrap p-5 text-start font-mono text-sm leading-6 [overflow-wrap:anywhere]">{item.text}</pre>
          ) : (
            <div className="flex flex-col items-center gap-4 px-6 py-10">
              <FileIcon item={item} />
              <bdi data-i18n-skip="" className="break-all text-center text-sm">{item.name}</bdi>
              {download && <a className="rounded-full bg-primary px-6 py-3 text-sm text-white" href={download} download={item.name}>Download</a>}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function AttachmentList({ items, onRemove }) {
  const [selected, setSelected] = useState(null);
  if (!items?.length) return null;
  const preview = items.find(item => item.id === selected);
  return (
    <div className={'flex min-w-0 flex-wrap gap-2 ' + (onRemove ? 'mb-2 max-h-[26dvh] overflow-y-auto p-0.5' : 'my-2')}>
      {items.map(item => (
        <div key={item.id} data-chat-file="" className={'flex w-full min-w-0 max-w-full items-center rounded-2xl border border-border bg-surface shadow-sm transition-colors hover:border-primary/50 focus-within:border-primary ' + (onRemove ? "sm:w-56" : "sm:w-48")}>
          <button type="button" data-i18n-skip="" title={item.name} aria-haspopup="dialog" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl p-2 text-start focus-visible:outline-2 focus-visible:outline-primary" onClick={() => setSelected(item.id)}>
            {item.dataUrl?.startsWith("data:image/") ? (
              <img src={item.dataUrl} alt="" className="size-11 shrink-0 rounded-xl bg-surface-2 object-cover" loading="lazy" decoding="async" />
            ) : <FileIcon item={item} />}
            <FileDetails item={item} />
          </button>
          {onRemove && (
            <button type="button" onClick={() => onRemove(item.id)} aria-label="Remove attachment" className="group flex size-11 shrink-0 items-center justify-center rounded-full text-text-muted focus-visible:outline-2 focus-visible:outline-primary">
              <span className="rounded-full bg-surface-2 p-1 transition-colors group-hover:bg-surface-3 group-hover:text-text-main"><CloseIcon /></span>
            </button>
          )}
        </div>
      ))}
      {preview && <FilePreview item={preview} onClose={() => setSelected(null)} />}
    </div>
  );
}
