import type { ReactNode } from "react";

export function SportsCategoryFrame({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <main>
      <section aria-labelledby="sports-category-title" className="flex min-h-[148px] items-center justify-center bg-[#111] px-5 py-8 sm:min-h-[184px]">
        <h1 id="sports-category-title" className="text-center text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">{title}</h1>
      </section>
      {children}
    </main>
  );
}
