import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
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
      <svg aria-hidden="true" className="size-7" viewBox="0 0 448 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M380.9 97.1C339 55.1 283.2 32 224 32 101.5 32 1.5 131.9 1.4 254.4c0 39.1 10.2 77.3 29.6 111L0 480l117.5-30.8c32.4 17.7 68.9 27 106.3 27h.1c122.5 0 222.5-99.8 222.6-222.3.1-59.3-23-115-65.6-156.8zM223.9 438.7c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.7 18.3 18.6-68-4.4-7c-18.5-29.4-28.2-63.4-28.2-98.2.1-101.7 82.9-184.4 184.7-184.4 49.3 0 95.7 19.2 130.5 54.1 34.8 34.9 54 81.3 53.9 130.6 0 101.8-82.9 184.3-184.7 184.3zm101.5-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.5-14.3 18-17.5 21.7-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9s-19.4 19-19.4 46.3c0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.7 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.4-5-3.8-10.5-6.5z" />
      </svg>
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 rounded-full bg-zinc-950 px-3 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        WhatsApp
      </span>
    </a>
    </>
  );
}
