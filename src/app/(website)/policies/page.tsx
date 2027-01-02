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
          <section id="privacy" className="scroll-mt-28">
            <p>At <strong className="text-zinc-950">Salman Sports</strong>, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website or make a purchase.</p>

            <section className="mt-9">
              <h2 className="text-xl font-semibold text-zinc-950">Information We Collect</h2>
              <p className="mt-3">When you interact with our website, we may collect the following information:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
                <li>Full name</li>
                <li>Phone number</li>
                <li>Email address</li>
                <li>Shipping and billing address</li>
                <li>Order and transaction details</li>
              </ul>
              <p className="mt-3">We only collect information that is necessary to provide our services and improve your shopping experience.</p>
            </section>

            <section className="mt-9">
              <h2 className="text-xl font-semibold text-zinc-950">How We Use Your Information</h2>
              <p className="mt-3">Your information is used to:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
                <li>Process and deliver your orders</li>
                <li>Provide customer support</li>
                <li>Communicate order updates and confirmations</li>
              </ul>
              <p className="mt-3">We do not sell or rent your personal information to third parties. Your data is only shared with service providers (such as courier companies) when necessary to complete your order.</p>
            </section>

            <section className="mt-9">
              <h2 className="text-xl font-semibold text-zinc-950">Sharing of Information</h2>
              <p className="mt-3">Your personal data is not sold, rented, or shared with third parties except:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-red-600">
                <li>Courier and delivery services for order fulfilment</li>
                <li>Payment service providers for transaction processing</li>
                <li>When required by law or legal authorities</li>
              </ul>
            </section>

            <section className="mt-9">
              <h2 className="text-xl font-semibold text-zinc-950">Data Security</h2>
              <p className="mt-3">We implement reasonable security measures to protect your personal information from unauthorised access, loss, or misuse. However, no online platform can guarantee complete security.</p>
            </section>

            <section className="mt-9">
              <h2 className="text-xl font-semibold text-zinc-950">Cookies</h2>
              <p className="mt-3">Our website may use cookies to improve user experience, analyze website traffic, and remember user preferences. You may disable cookies in your browser settings if you prefer.</p>
            </section>

            <p className="mt-9 border-l-2 border-red-600 pl-4 font-medium text-zinc-900">By using our website, you agree to the terms of this Privacy Policy.</p>

            <section className="mt-9">
              <h2 className="text-xl font-semibold text-zinc-950">Privacy and Confidentiality</h2>
              <p className="mt-3">Welcome to the theshoppies.pk! We respect your privacy and want to protect your personal information. To learn more, please read this Privacy Policy.</p>
              <p className="mt-3">This Privacy Policy explains how we collect, use, and (under certain conditions) disclose your personal information. This Privacy Policy also describes the steps we have taken to secure your personal information. Finally, this Privacy Policy explains your options regarding the collection, use, and disclosure of your personal information. By visiting the Site directly or through another site, you accept the practices described in this Policy.</p>
              <p className="mt-3">Data protection is a matter of trust, and your privacy is important to us. We shall therefore only use your name and other information which relates to you in the manner set out in this Privacy Policy. We will only collect information where we must do so, and we will only collect information if it is relevant to our dealings with you.</p>
              <p className="mt-3">We will only keep your information for as long as we are either required to by law or as is relevant for the purposes for which it was collected.</p>
              <p className="mt-3">You can visit the site and browse without having to provide personal details. During your visit to the site, you remain anonymous and at no time can we identify you unless you have an account on the site and log on with your user name and password.</p>
            </section>

          </section>
        </article>
      </div>
    </main>
  );
}
