import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Learn about return eligibility, the return process, and refunds for Salman Sports orders.",
  alternates: { canonical: "/return-refund-policy/" },
  robots: { index: true, follow: true },
};

const listClassName = "mt-3 list-disc space-y-1 pl-6 marker:text-red-600";
const sectionClassName = "mt-9";
const headingClassName = "text-xl font-semibold text-zinc-950";

export default function ReturnRefundPolicyPage() {
  return (
    <main>
      <section aria-labelledby="return-policy-title" className="flex min-h-[148px] items-center justify-center bg-[#111] px-5 py-8 sm:min-h-[184px]">
        <h1 id="return-policy-title" className="text-center text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">Return &amp; Refund Policy</h1>
      </section>
      <div className="mx-auto w-full px-3 py-8 sm:px-6 lg:py-12 nav:w-[94vw] nav:px-4 xl:w-[80vw]">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="transition-colors hover:text-red-600">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">Return &amp; Refund Policy</span>
        </nav>

        <article className="max-w-3xl text-[15px] leading-7 text-zinc-700">
          <p>At <strong className="text-zinc-950">Salman Sports</strong>, we aim to provide high-quality sports products and customer satisfaction. Please read our Return &amp; Refund Policy carefully before making a purchase.</p>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Return Eligibility</h2>
            <p className="mt-3">Products are eligible for return if:</p>
            <ul className={listClassName}>
              <li>The return request is made within <strong className="text-zinc-950">7 days of delivery</strong></li>
              <li>The product is unused, unworn, and in original packaging</li>
              <li>Tags, labels, and accessories are intact</li>
            </ul>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Valid Reasons for Return</h2>
            <p className="mt-3">Returns are accepted only in the following cases:</p>
            <ul className={listClassName}>
              <li>Manufacturing defect</li>
              <li>Wrong product delivered</li>
              <li>Product damaged during delivery</li>
            </ul>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Return Process</h2>
            <p className="mt-3">To request a return:</p>
            <ol className="mt-3 list-decimal space-y-1 pl-6 marker:font-semibold marker:text-red-600">
              <li>Contact customer support within 7 days</li>
              <li>Share order details and issue proof</li>
              <li>Follow the provided return instructions</li>
            </ol>
            <p className="mt-3">Returns without prior approval may not be accepted.</p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Refund Policy</h2>
            <ul className={listClassName}>
              <li>Refunds are processed after inspection of the returned item</li>
              <li>Approved refunds are issued within <strong className="text-zinc-950">7–10 business days</strong></li>
              <li>Shipping and handling charges are non-refundable</li>
            </ul>
            <p className="mt-3">Refunds are processed via the original payment method or store credit.</p>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Non-Returnable Items</h2>
            <p className="mt-3">The following items are <strong className="text-zinc-950">not eligible</strong> for return or refund:</p>
            <ul className={listClassName}>
              <li>Sale or discounted products</li>
              <li>Products damaged due to misuse</li>
              <li>Items returned after the allowed time</li>
            </ul>
          </section>

          <section className={sectionClassName}>
            <h2 className={headingClassName}>Policy Updates</h2>
            <p className="mt-3">Salman Sports reserves the right to modify this Return &amp; Refund Policy at any time.</p>
          </section>
        </article>
      </div>
    </main>
  );
}
