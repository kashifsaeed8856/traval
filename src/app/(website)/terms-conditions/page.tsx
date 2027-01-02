import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the terms for using the Salman Sports website and placing an order.",
  alternates: { canonical: "/terms-conditions/" },
  robots: { index: true, follow: true },
};

export default function TermsAndConditionsPage() {
  return (
    <main>
      <section aria-labelledby="terms-title" className="flex min-h-[148px] items-center justify-center bg-[#111] px-5 py-8 sm:min-h-[184px]">
        <h1 id="terms-title" className="text-center text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">Terms &amp; Conditions</h1>
      </section>
      <div className="mx-auto w-full px-3 py-8 sm:px-6 lg:py-12 nav:w-[94vw] nav:px-4 xl:w-[80vw]">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="transition-colors hover:text-red-600">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">Terms &amp; Conditions</span>
        </nav>

        <article className="max-w-3xl text-[15px] leading-7 text-zinc-700">
          <p>At <strong className="text-zinc-950">Salman Sports</strong>, your privacy is extremely important to us. This Privacy Policy document explains in detail how we collect, use, protect, and handle your personal information when you visit our website, place an order, or communicate with us.</p>

          <p className="mt-5">By using our website, you agree to the collection and use of information in accordance with this Privacy Policy.</p>

          <hr className="my-8 border-zinc-200" />

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-950">Information We Collect</h2>
            <p className="mt-3">When you use our website, we may collect the following types of information:</p>
            <h3 className="mt-5 text-base font-semibold text-zinc-950">Personal Information</h3>
            <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
              <li>Full name</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>Shipping and billing address</li>
            </ul>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Pricing &amp; Payments</h2>
            <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
              <li>All prices are listed on the website and are subject to change without notice</li>
              <li>Payment must be completed before order processing</li>
              <li>In case of pricing errors, we reserve the right to cancel the order</li>
            </ul>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Orders &amp; Cancellation</h2>
            <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
              <li>Orders are confirmed after successful placement</li>
              <li>We reserve the right to cancel or refuse any order due to stock issues, pricing errors, or suspicious activity</li>
            </ul>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Shipping &amp; Delivery</h2>
            <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
              <li>Delivery timelines are estimated and may vary</li>
              <li>Delays caused by courier services, weather, or unforeseen circumstances are not our responsibility</li>
            </ul>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Intellectual Property</h2>
            <p className="mt-3">All content on this website, including text, images, logos, and graphics, is the property of Salman Sports and may not be copied, reproduced, or reused without written permission.</p>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Limitation of Liability</h2>
            <p className="mt-3">Salman Sports shall not be held responsible for any indirect or incidental damages arising from the use of this website or products purchased.</p>
          </section>

          <p className="mt-3">These Terms &amp; Conditions may be updated at any time without prior notice.</p>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Changes to Terms</h2>
            <p className="mt-3">We may update these Terms &amp; Conditions at any time without prior notice. Continued use of the website means acceptance of updated terms.</p>
          </section>
        </article>
      </div>
    </main>
  );
}
