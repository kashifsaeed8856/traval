import Link from "next/link";

export function SectionHeading({ eyebrow, title, description, href, linkLabel, dark = false, centered = false }: { eyebrow?: string; title: string; description?: string; href?: string; linkLabel?: string; dark?: boolean; centered?: boolean }) {
  return (
    <div className={`mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between ${centered ? "sm:justify-center" : ""}`}>
      <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
        {eyebrow && <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-red-600">{eyebrow}</p>}
        <h2 className={`mt-2 text-2xl font-black tracking-[-0.035em] sm:text-3xl ${dark ? "text-white" : "text-zinc-950"}`}>{title}</h2>
        {description && <p className={`mt-2 max-w-xl text-sm leading-6 ${dark ? "text-zinc-400" : "text-zinc-500"}`}>{description}</p>}
      </div>
      {href && linkLabel && <Link href={href} className="inline-flex w-fit items-center border-b border-zinc-900 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-900 transition-colors hover:border-red-600 hover:text-red-600">{linkLabel}</Link>}
    </div>
  );
}
