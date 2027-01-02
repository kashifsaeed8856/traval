import type { Metadata } from "next";
import { ContactForm } from "@/components/layout/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Salman Sports for product, order, and custom sportswear support.",
  alternates: { canonical: "/contact-us/" },
};

export default function ContactUsPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-20">
        <section aria-labelledby="contact-title" className="max-w-md">
          <h1 id="contact-title" className="text-3xl font-semibold tracking-wide text-zinc-950 sm:text-4xl">CONTACT US</h1>
          <div className="mt-6 border-t border-zinc-300 pt-6 text-sm leading-6 text-zinc-950 sm:text-base">
            <p><strong>Email:</strong> <a className="transition-colors hover:text-red-600" href="mailto:info@salmansports.com">info@salmansports.com</a></p>
            <p><strong>Phone:</strong> <a className="transition-colors hover:text-red-600" href="tel:+923434422398">+92 343 4422398</a></p>
            <p><strong>WhatsApp:</strong> <a className="transition-colors hover:text-red-600" href="https://wa.link/nx3dft" target="_blank" rel="noreferrer">+92 343 4422398</a></p>
          </div>
          <p className="mt-7 max-w-sm text-[15px] leading-7 text-zinc-500">Whether you’re looking for answers, would like to solve a problem, or just want to let us know how we did, you’ll find us ready to help.</p>
        </section>

        <section aria-label="Send us a message" className="w-full">
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
