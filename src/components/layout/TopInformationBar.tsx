import { Mail, Phone } from "lucide-react";

export function TopInformationBar() {
  return (
    <div className="bg-transparent text-[#111]">
      <div className="relative mx-auto flex min-h-10 w-full items-center justify-between gap-2 px-3 py-1.5 text-[10px] sm:grid sm:grid-cols-[1fr_auto_1fr] sm:justify-normal sm:px-6 sm:text-[11px] nav:w-[94vw] nav:px-4 xl:w-[80vw] after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-[98%] after:-translate-x-1/2 after:bg-gradient-to-r after:from-zinc-300/80 after:via-zinc-300/80 after:to-white/90 after:content-['']">
        <div className="hidden min-w-0 items-center gap-3 text-zinc-700 sm:flex lg:gap-5">
          <a href="tel:+923434422398" className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-red-700"><Phone aria-hidden="true" className="size-3 text-red-600" />+92 3434422398</a>
          <span aria-hidden="true" className="text-zinc-500">|</span>
          <a href="mailto:info@salmansports.com" className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-red-700"><Mail aria-hidden="true" className="size-3 text-red-600" />info@salmansports.com</a>
        </div>
        <a href="https://wa.link/nx3dft" target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center justify-center gap-1 text-center text-zinc-500 transition-colors hover:text-zinc-700 sm:justify-self-center">
          <span className="font-semibold text-red-600">WhatsApp</span><span>for Customized Orders!!</span>
        </a>
        <a href="https://salmansports.com/our-policies/" target="_blank" rel="noreferrer" className="relative hidden min-h-8 shrink-0 items-center rounded-full bg-[#f71925] px-5 text-[10px] font-semibold tracking-[0.03em] text-white shadow-sm transition-colors duration-200 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-red-600 before:absolute before:-left-3 before:top-1/2 before:h-4 before:w-px before:-translate-y-1/2 before:bg-white/80 nav:inline-flex nav:justify-self-end">OUR POLICIES</a>
      </div>
    </div>
  );
}
