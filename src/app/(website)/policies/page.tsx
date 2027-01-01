import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Salman Sports collects, uses, shares, and protects personal information when you browse or place an order.",
  alternates: { canonical: "/privacy-policy/" },
  robots: { index: true, follow: true },
};

export default function PoliciesPage() {
  return (
    <main>
      <section aria-labelledby="policy-title" className="flex min-h-[148px] items-center justify-center bg-[#111] px-5 py-8 sm:min-h-[184px]">
        <h1 id="policy-title" className="text-center text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">Privacy Policy</h1>
      </section>
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="transition-colors hover:text-red-600">Home</Link><span aria-hidden="true">/</span><span className="text-zinc-800">Our Policies</span>
        </nav>
        <article className="max-w-3xl text-[15px] leading-7 text-zinc-700">
          <p>At <strong className="text-zinc-950">Salman Sports</strong>, we are committed to protecting your privacy and handling your personal information responsibly. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website or make a purchase.</p>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Information We Collect</h2>
            <p className="mt-3">When you interact with our website, we may collect the information needed to process and support your order, including:</p>
            <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
              <li>Full name</li><li>Phone number and email address</li><li>Shipping and billing address</li><li>Order and transaction details</li>
            </ul>
            <p className="mt-3">We collect information that is relevant to providing our services and supporting your shopping experience.</p>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">How We Use Your Information</h2>
            <p className="mt-3">We use your information to process and deliver orders, provide customer support, and send order updates and confirmations.</p>
            <p className="mt-3">We do not sell or rent your personal information. We share information with service providers only when needed to complete an order or provide a requested service.</p>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Sharing of Information</h2>
            <p className="mt-3">Your personal information may be shared with courier and delivery services for order fulfilment, payment providers for transaction processing, or legal authorities when disclosure is required by law.</p>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Data Security</h2>
            <p className="mt-3">We use reasonable security measures to help protect your personal information from unauthorised access, loss, or misuse. No online platform can guarantee complete security.</p>
          </section>

          <section className="mt-9">
            <h2 className="text-xl font-semibold text-zinc-950">Cookies</h2>
            <p className="mt-3">Our website may use cookies to improve your experience, understand website traffic, and remember preferences. You can disable cookies in your browser settings; some website features may then work differently.</p>
          </section>

          <p className="mt-9 border-l-2 border-red-600 pl-4 font-medium text-zinc-900">By using our website, you agree to the practices described in this Privacy Policy.</p>
          <section className="mt-9 border-t border-zinc-200 pt-6">
            <h2 className="text-xl font-semibold text-zinc-950">Privacy and Confidentiality</h2>
            <p className="mt-3">You can browse the website without submitting personal details. We can identify information associated with you when you choose to provide it, such as when placing an order. We keep information for as long as it is needed for the purposes described above or as required by law.</p>
          </section>
          <section id="terms" className="mt-9 border-t border-zinc-200 pt-6">
            <h2 className="text-xl font-semibold text-zinc-950">Terms &amp; Conditions</h2>
            <p className="mt-3">For questions about order terms, contact <a className="text-red-600 underline" href="mailto:info@salmansports.com">Salman Sports customer care</a>.</p>
          </section>
          <section id="returns" className="mt-9 border-t border-zinc-200 pt-6">
            <h2 className="text-xl font-semibold text-zinc-950">Return &amp; Refund Policy</h2>
            <p className="mt-3">For return or refund questions, contact <a className="text-red-600 underline" href="mailto:info@salmansports.com">Salman Sports customer care</a> with your order details.</p>
          </section>
        </article>
      </div>
    </main>
  );
}
