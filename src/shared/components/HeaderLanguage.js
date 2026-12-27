"use client";

import { useState } from "react";
import { useLocale } from "@/i18n/useLocale";
import { FONT_LABELS } from "@/i18n/fontLabels";
import { LOCALE_FLAGS } from "@/shared/constants/locales";
import LanguageSwitcher from "./LanguageSwitcher";

export default function HeaderLanguage() {
  const [open, setOpen] = useState(false);
  const locale = useLocale();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex size-8 items-center justify-center rounded-full text-text-muted hover:text-text-main hover:bg-white/45 dark:hover:bg-white/8 transition-all"
        data-i18n-skip="true"
        title={FONT_LABELS[locale][0]}
        aria-label={FONT_LABELS[locale][0]}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="text-lg leading-none">{LOCALE_FLAGS[locale] || "🌐"}</span>
      </button>

      <LanguageSwitcher
        hideTrigger
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
