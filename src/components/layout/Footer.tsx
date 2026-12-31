import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { customerCareLinks, socialLinks } from "@/lib/site-footer";

export function Footer() {
  return (
    <>
    <footer className="border-t border-zinc-200 bg-white text-[14px] font-normal leading-[23px] text-[#111]" style={{ fontFamily: "Lato, sans-serif" }}>
      <div className="mx-auto max-w-[1400px] px-5 pb-9 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-10 nav:w-[80vw] nav:max-w-none nav:px-5">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr] lg:gap-16">
          <section aria-labelledby="footer-company-heading" className="max-w-md">
            <Link href="/" aria-label="Salman Sports home" className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600">
              <Image src="/images/logo.png" alt="Salman Sports" width={458} height={117} className="h-auto w-[188px]" />
            </Link>
            <h2 id="footer-company-heading" className="sr-only">About Salman Sports</h2>
            <p className="mt-5 max-w-sm text-sm font-normal leading-[23px] text-[#111]">Premium customized sportswear manufacturers in Pakistan.</p>
            <div className="mt-5 flex items-start gap-2 text-sm font-normal leading-[23px] text-[#111]"><MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-red-600" /><span>Lahore, Pakistan</span></div>
            <div className="mt-3 grid gap-2 text-sm font-normal leading-[23px] text-[#111]">
              <a href="tel:+923434422398" className="inline-flex w-fit items-center gap-2 text-black transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"><Phone aria-hidden="true" className="size-3.5 text-red-600" />+92 3434422398</a>
              <a href="mailto:info@salmansports.com" className="inline-flex w-fit items-center gap-2 text-black transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"><Mail aria-hidden="true" className="size-3.5 text-red-600" />info@salmansports.com</a>
            </div>
          </section>

          <section aria-labelledby="footer-social-heading">
            <h2 id="footer-social-heading" className="text-xs font-black uppercase tracking-[0.18em] text-black">Social links</h2>
            <ul className="mt-5 grid gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noreferrer" className="text-sm font-normal leading-[23px] text-[#111] transition-colors hover:text-red-600">{social.label}</a>
                  ) : (
                    <span title="Social profile URL has not been configured" aria-disabled="true" className="text-sm font-normal leading-[23px] text-[#111]">{social.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-care-heading">
            <h2 id="footer-care-heading" className="text-xs font-black uppercase tracking-[0.18em] text-black">Customer care</h2>
            <ul className="mt-5 grid gap-3">
              {customerCareLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <Link href={link.href} className="text-sm font-normal leading-[23px] text-[#111] transition-colors hover:text-red-600">{link.label}</Link>
                  ) : (
                    <span title="Policy page has not been added yet" aria-disabled="true" className="text-sm font-normal leading-[23px] text-[#111]">{link.label}</span>
                  )}
                </li>
              ))}
              <li className="pt-2"><a href="mailto:info@salmansports.com?subject=Customer%20care" className="text-sm font-normal leading-[23px] text-[#111] transition-colors hover:text-red-600">Contact customer care</a></li>
            </ul>
          </section>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-6 sm:mt-14 lg:mt-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-normal leading-[23px] text-[#111]">Developed by <span className="font-bold">Digistartup UK</span>, &copy; Copyright 2026 Salman Sports</p>
            <Image
              src="/images/payments.png"
              alt="Accepted payment methods: Visa, Mastercard, PayPal, American Express, Visa Electron, and Maestro"
              width={255}
              height={22}
              className="h-auto w-[255px] max-w-full object-contain object-left sm:object-right"
            />
          </div>
        </div>
      </div>
    </footer>
    <a
      href="https://wa.link/nx3dft"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Salman Sports on WhatsApp at +92 3434422398"
      className="group fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition duration-200 hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] sm:bottom-6 sm:right-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 rounded-full bg-zinc-950 px-3 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        WhatsApp
      </span>
    </a>
    </>
  );
}
