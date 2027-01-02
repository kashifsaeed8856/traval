import type { Metadata } from "next";
import Link from "next/link";
import { FAQsAccordion } from "@/components/layout/FAQsAccordion";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about custom designs, orders, delivery, samples, fabrics, sizing, and returns at Salman Sports.",
  alternates: { canonical: "/faqs/" },
};

export default function FAQsPage() {
  return (
    <main>
      <section aria-labelledby="faqs-title" className="flex min-h-[148px] items-center justify-center bg-[#111] px-5 py-8 sm:min-h-[184px]">
        <h1 id="faqs-title" className="text-center text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">Frequently Asked Questions (FAQs)</h1>
      </section>
      <div className="mx-auto w-full px-3 py-8 sm:px-6 lg:py-12 nav:w-[94vw] nav:px-4 xl:w-[80vw]">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="transition-colors hover:text-red-600">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">FAQs</span>
        </nav>

        <FAQsAccordion items={faqs} />
      </div>
    </main>
  );
}


