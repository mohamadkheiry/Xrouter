"use client";

import { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LOCALES, LOCALE_NAMES } from "@/i18n/config";
import { LOCALE_FLAGS } from "@/shared/constants/locales";
import { savePreferredLocale } from "@/i18n/preference";
import { reloadTranslations } from "@/i18n/runtime";
import { useLocale } from "@/i18n/useLocale";
import { fontOptions, readFont, saveFont } from "@/i18n/fonts";
import { FONT_LABELS } from "@/i18n/fontLabels";
import { useDialogBehavior } from "./Modal";

function FontPicker({ locale, disabled }) {
  const [, label, defaultName, systemName, sample] = FONT_LABELS[locale];
  const [font, setFont] = useState(() => readFont(locale));
  const selectId = useId();

  return (
    <div data-i18n-skip="true" className="space-y-3 border-b border-border p-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <label htmlFor={selectId} className="flex flex-wrap items-baseline gap-2 text-sm font-medium">
          {label}
          <bdi className="text-xs text-text-muted">{LOCALE_NAMES[locale]}</bdi>
        </label>
        <select
          id={selectId}
          disabled={disabled}
          value={font}
          onChange={event => setFont(saveFont(locale, event.target.value))}
          className="min-h-11 w-full min-w-0 max-w-full rounded-xl border border-border bg-bg ps-3 text-start text-sm text-text-main focus-visible:outline-2 focus-visible:outline-primary sm:w-64"
        >
          {fontOptions(locale).map(({ id, name, stack }) => (
            <option key={id} value={id} style={{ fontFamily: stack }}>
              {id === "default" ? defaultName : id === "system" ? systemName : name}
            </option>
          ))}
        </select>
      </div>
      <p className="rounded-xl bg-primary/5 px-4 py-3 text-start text-base leading-relaxed text-text-main" lang={locale}>
        {sample}
      </p>
    </div>
  );
}

export default function LanguageSwitcher({ className = "", isOpen: controlledOpen, onClose, hideTrigger = false }) {
  const locale = useLocale();
  const [isPending, setIsPending] = useState(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const modalRef = useRef(null);
  const titleId = useId();
  const title = FONT_LABELS[locale][0];
  const isOpen = controlledOpen ?? internalOpen;
  const close = () => {
    setInternalOpen(false);
    onClose?.(locale);
  };

  useDialogBehavior({ isOpen, onClose: close, panelRef: modalRef });

  const handleSetLocale = async (nextLocale) => {
    if (nextLocale === locale || isPending) return;
    setIsPending(true);
    try {
      await savePreferredLocale(nextLocale);
      await reloadTranslations();
      // Keep the dialog open so the new language's font can be chosen immediately.
      requestAnimationFrame(() => {
        modalRef.current?.querySelector("[data-language-scroll]")?.scrollTo(0, 0);
        modalRef.current?.querySelector("select")?.focus({ preventScroll: true });
      });
    } catch (err) {
      console.error("Failed to set locale:", err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className={className}>
      {!hideTrigger && (
        <button
          type="button"
          onClick={() => setInternalOpen(true)}
          data-i18n-skip="true"
          className="flex min-h-11 items-center gap-2 px-3 py-2 rounded-full text-text-muted hover:text-text-main hover:bg-white/45 dark:hover:bg-white/8 transition-colors"
          title={title}
          aria-label={title}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[20px]">language</span>
          <bdi lang={locale} className="text-sm font-medium">{LOCALE_NAMES[locale]}</bdi>
          <span aria-hidden="true" className="text-lg">{LOCALE_FLAGS[locale]}</span>
        </button>
      )}

      {isOpen && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="absolute inset-0 lg-scrim" onClick={close} />
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-busy={isPending}
            tabIndex={-1}
            className="relative flex max-h-[88dvh] w-full min-w-0 max-w-2xl flex-col overflow-hidden rounded-[24px] lg-glass-strong lg-materialize"
          >
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2 sm:ps-6">
              <h2 id={titleId} data-i18n-skip="true" className="text-lg font-semibold text-text-main">{title}</h2>
              <button
                type="button"
                onClick={close}
                className="flex size-11 shrink-0 items-center justify-center rounded-full text-text-muted hover:bg-black/5 dark:hover:bg-white/8"
                aria-label="Close"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div data-language-scroll className="min-h-0 overflow-y-auto overscroll-contain">
              <FontPicker key={locale} locale={locale} disabled={isPending} />
              <div data-i18n-skip="true" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-2 p-4 sm:grid-cols-3 sm:px-6">
                {[locale, ...LOCALES.filter(item => item !== locale)].map(item => {
                  const active = locale === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSetLocale(item)}
                      aria-disabled={isPending}
                      className={"flex min-h-12 min-w-0 items-center gap-2 rounded-xl px-2 py-2 text-start text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary sm:px-3 " +
                        (active ? "bg-primary/10 font-semibold text-primary ring-1 ring-inset ring-primary" :
                          "text-text-main hover:bg-black/5 dark:hover:bg-white/5")}
                    >
                      <span dir="ltr" aria-hidden="true" className="inline-flex h-7 min-w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg px-1 text-[11px] font-semibold uppercase text-text-muted">{item}</span>
                      <bdi lang={item} className="min-w-0 [overflow-wrap:anywhere]">{LOCALE_NAMES[item]}</bdi>
                      {active && <span aria-hidden="true" className="material-symbols-outlined ms-auto text-lg">check</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
