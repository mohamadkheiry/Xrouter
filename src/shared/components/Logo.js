import Image from "next/image";

export default function Logo() {
  return (
    <span
      dir="ltr"
      translate="no"
      data-i18n-skip="true"
      className="inline-flex items-center gap-[0.4em] align-middle font-bold tracking-[-0.055em] text-text-main"
    >
      <Image src="/favicon.svg" width={48} height={48} className="size-[1.6em]" alt="" unoptimized />
      Xrouter
    </span>
  );
}
