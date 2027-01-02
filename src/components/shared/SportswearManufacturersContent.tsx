import Image from "next/image";
import { ContactForm } from "@/components/layout/ContactForm";
import { FAQsAccordion } from "@/components/layout/FAQsAccordion";
import { faqs } from "@/lib/faqs";

export function SportswearManufacturersContent() {
  return (
    <main className="bg-white">
      <section aria-labelledby="sportswear-manufacturers-title" className="mx-auto max-w-7xl px-5 pb-4 pt-12 sm:px-8 sm:pb-6 sm:pt-16 lg:px-10 lg:pb-8 lg:pt-20">
        <h1 id="sportswear-manufacturers-title" className="text-center text-[26px] font-semibold leading-9 text-[#f41c26]" style={{ fontFamily: "Montserrat, sans-serif" }}>SPORTSWEAR MANUFACTURERS IN PAKISTAN</h1>
        <div className="mx-auto mt-7 max-w-5xl space-y-4 text-center text-[15px] leading-7 text-zinc-600 sm:mt-9 sm:text-base sm:leading-8">
          <p>Salman Sports is a custom sportswear manufacturer and exporter in Pakistan. We provide a comprehensive range of services for sportswear brands and startups looking for quality sportswear and activewear manufacturing.</p>
          <p>We manufacture customized sportswear, gym wear, and team wear using cut and sew, heat transfer, sublimation, screen printing, and embroidery for training, professional sports, and promotional use.</p>
          <p>Our Lahore-based factory supports brands with advice and manufacturing at every stage. We have built a reputation for high-quality samples and small production runs in sportswear and activewear.</p>
        </div>
      </section>

      <section aria-labelledby="our-process-title" className="bg-white px-5 pb-4 pt-0 sm:px-8 sm:pb-6 sm:pt-2 lg:px-10 lg:pb-8 lg:pt-4">
        <div className="mx-auto max-w-7xl">
          <h2 id="our-process-title" className="text-center text-[26px] font-semibold leading-9 text-[#f41c26]" style={{ fontFamily: "Montserrat, sans-serif" }}>OUR PROCESS</h2>
          <div className="mt-9 grid gap-6 sm:mt-12 md:grid-cols-3 lg:gap-8">
            <article className="overflow-hidden bg-transparent">
              <div className="relative aspect-[3/2] bg-white">
                <Image src="/images/Submit-your-design.webp" alt="Custom sportswear design concept shown on a team jersey" fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 380px" className="object-cover" />
              </div>
              <div className="px-2 pt-5">
                <h3 className="text-center text-lg font-bold text-zinc-950">SUBMIT YOUR DESIGN</h3>
                <p className="mt-3 text-center text-sm leading-6 text-zinc-600">Bring your ideas to life by creating a sportswear design. Upload your own design files or share your idea and let our team help bring it together.</p>
              </div>
            </article>

            <article className="overflow-hidden bg-transparent">
              <div className="relative aspect-[3/2] bg-white">
                <Image src="/images/Finalize-your-order.webp" alt="Final custom team jersey design ready for approval" fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 380px" className="object-cover" />
              </div>
              <div className="px-2 pt-5">
                <h3 className="text-center text-lg font-bold text-zinc-950">FINALIZE YOUR ORDER</h3>
                <p className="mt-3 text-center text-sm leading-6 text-zinc-600">Once the initial layout is ready, our design team will prepare it for production, handle requested changes, and share the final proof for your approval.</p>
              </div>
            </article>

            <article className="overflow-hidden bg-transparent">
              <div className="relative aspect-[3/2] bg-white">
                <Image src="/images/SAY%20CHEESE%20%F0%9F%98%80.webp" alt="A team wearing its completed custom sportswear" fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 380px" className="object-cover" />
              </div>
              <div className="px-2 pt-5">
                <h3 className="text-center text-lg font-bold text-zinc-950">SAY CHEESE ðŸ˜€</h3>
                <p className="mt-3 text-center text-sm leading-6 text-zinc-600">Weâ€™ll keep you updated throughout production. Once your custom-made kit arrives, we hope youâ€™ll snap a picture and share it with us.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="what-makes-us-different-title" className="mx-auto max-w-7xl px-5 pb-14 pt-0 sm:px-8 sm:pb-16 sm:pt-2 lg:px-10 lg:pb-20 lg:pt-4">
        <h2 id="what-makes-us-different-title" className="text-center text-[26px] font-semibold leading-9 text-[#f41c26]" style={{ fontFamily: "Montserrat, sans-serif" }}>WHAT MAKES US DIFFERENT?</h2>
        <div className="mt-9 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <article className="text-center">
            <h3 className="text-lg font-bold tracking-wide text-zinc-950">NO MINIMUMS</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-600">Unlike manufacturers that only accept bulk orders, we can make a single customized item. You can order one piece at a price comparable to a similar branded product.</p>
          </article>
          <article className="text-center">
            <h3 className="text-lg font-bold tracking-wide text-zinc-950">COMPLETE CONTROL</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-600">Choose from a wide range of styles and size options. Progressive quantity discounts help you control the cost of your custom sportswear order.</p>
          </article>
          <article className="text-center">
            <h3 className="text-lg font-bold tracking-wide text-zinc-950">SMART PRODUCTION</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-600">Our in-house design, manufacturing, and printing facilities help us manage key production steps and maintain consistent quality for sports kits.</p>
          </article>
          <article className="text-center">
            <h3 className="text-lg font-bold tracking-wide text-zinc-950">STELLAR TEAM</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-600">With decades of combined experience, our team is here to help you through each stage of custom manufacturing and make mass customization more accessible.</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="submit-design-title" className="mx-auto max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-10">
        <h2 id="submit-design-title" className="text-center text-2xl font-semibold text-zinc-950 sm:text-3xl">SUBMIT YOUR DESIGN</h2>
        <div className="mx-auto mt-8 max-w-[462px]">
          <ContactForm designSubmission />
        </div>
      </section>

      <section aria-labelledby="manufacturer-faqs-title" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <h2 id="manufacturer-faqs-title" className="mb-8 text-center text-[26px] font-semibold leading-9 text-zinc-950" style={{ fontFamily: "Montserrat, sans-serif" }}>Frequently Asked Questions (FAQs)</h2>
        <FAQsAccordion items={faqs} className="w-full max-w-none" />
      </section>
    </main>
  );
}


