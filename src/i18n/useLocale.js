"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_LOCALE } from "./config";
import { onLocaleChange } from "./runtime";
import { getPreferredLocale } from "./preference";

export function useLocale() {
  return useSyncExternalStore(onLocaleChange, getPreferredLocale, () => DEFAULT_LOCALE);
}
