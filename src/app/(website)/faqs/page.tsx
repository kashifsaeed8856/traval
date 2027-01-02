import type { Metadata } from "next";
import Link from "next/link";
import { FAQsAccordion, type FAQEntry } from "@/components/layout/FAQsAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about custom designs, orders, delivery, samples, fabrics, sizing, and returns at Salman Sports.",
  alternates: { canonical: "/faqs/" },
};

const faqs: FAQEntry[] = [
  {
    question: "How can I get help with my design and placing the order?",
    answer: <>
      <p>Share your idea and requirements with our team, and we can help turn them into a design for your sportswear. We’ll work with you on revisions, including reworking the design if your direction changes, until you are ready to approve it for production.</p>
      <p className="mt-3">For custom design questions, help placing an order, or a review before you submit your design, contact our support team through your preferred support channel. We can point out any details that may need attention.</p>
    </>,
  },
  {
    question: "How can I be sure my design will be perfect?",
    answer: <>
      <p>Our design team reviews submitted designs for common issues, such as alignment, colour variations, and image resolution. Before production begins, we’ll send you final mockups and a detailed document for approval.</p>
      <p className="mt-3">We’ll also share progress updates during production so you can review the work as it moves forward.</p>
    </>,
  },
  {
    question: "Is there a minimum order quantity and do you offer discounts on bulk orders?",
    answer: <>
      <p>Most products on our website have no minimum order quantity, so you can order a single custom item. Some products have a minimum because producing a single customised item can make its cost much higher.</p>
      <p className="mt-3">Bulk quantity discounts are available, and the discount depends on the product and quantity. Contact our team for a quote or to ask whether an exception to a minimum quantity is possible.</p>
    </>,
  },
  {
    question: "What will be the cost and how long will it take for the order to be delivered?",
    answer: <>
      <p>Our pricing is designed to show the full cost, including applicable product options, bulk discounts, taxes, and shipping, before you complete your order. For a custom or team order, contact us with your requirements and we’ll prepare a quotation.</p>
      <p className="mt-3">Custom apparel orders usually take 2 to 4 weeks. Timing can vary with order quantity and current workload. If you have a deadline, contact us with your order details so we can confirm whether we can meet it.</p>
    </>,
  },
  {
    question: "How can I place an order with different products, colours, or designs?",
    answer: <>
      <p>Contact our team with your requirements and we can guide you through the order. If you place it on the website, order each product or design variation separately.</p>
      <p className="mt-3">Different names and numbers can usually be entered through the product options and do not need to be treated as separate design variations. Eligible quantities may qualify for bulk pricing.</p>
    </>,
  },
  {
    question: "Before I place an order, can I get a sample?",
    answer: <>
      <p>Blank samples may be available so you can check fabric, stitching, and sizing before committing to a larger order. Depending on the product and quantity, a non-refundable sample fee may apply. A sample fee of Rs 2,000 per item is usually deducted from the total of an eligible final order; we’ll confirm the cost and credit with you before you proceed.</p>
      <p className="mt-3">For orders over 200 pieces or Rs 50,000, a printed sample is part of the approval process. If you need a printed sample before placing another order, contact us first to confirm the cost and whether 50% of that cost can be credited against the eventual full-size order.</p>
    </>,
  },
  {
    question: "I want a style that you don't have on your website. Can you help me develop something new?",
    answer: <>
      <p>Yes. We can discuss developing a new style or adapting a design you have in mind. If the item is entirely new to our range, pattern development may be offered without a development charge. If it is a variation of an existing product, a minimum order quantity may apply, often around 50 pieces. Contact us with your references and requirements so we can confirm timing, cost, and any minimum.</p>
      <p className="mt-3">We do not make unauthorised replicas or use designs that infringe another brand’s rights. If you’re unsure whether a design can be produced, share the details with us before ordering.</p>
    </>,
  },
  {
    question: "What kind of fabrics, printing, and embroidery options do you offer or recommend?",
    answer: <>
      <p>Our team can recommend fabrics for the sport and intended use. Before production, we’ll share relevant fabric details, such as GSM and composition, for your review. Fabric changes depend on availability and order quantity; custom fabric development may be possible for orders above 1,000 pieces.</p>
      <p className="mt-3">Many apparel products use sublimation printing, which can support detailed designs and names or numbers. Embroidery may be available or recommended for products such as sweatshirts, fleece, and hoodies. Options and pricing depend on the product.</p>
    </>,
  },
  {
    question: "I have a team or group order. Can every individual pay for their own order?",
    answer: <>
      <p>Yes, individual payments can be arranged for eligible team or group orders. Contact our team with your group requirements so we can set up the ordering process and explain the payment steps.</p>
    </>,
  },
  {
    question: "Regular size charts are not always a perfect fit for me. Can you do made-to-measure clothing?",
    answer: <>
      <p>Made-to-measure options may be available for fitness and sports clothing at no extra charge. Contact our team with the product and sizing requirements so we can confirm the details before you order.</p>
    </>,
  },
  {
    question: "What if I have a problem with my order?",
    answer: <>
      <p>If an item arrives faulty, damaged, or different from what you ordered, contact us promptly with your order details and clear photos of the issue. We’ll review it with you and explain the next steps, which may include a replacement or refund where applicable.</p>
      <p className="mt-3">Please keep the item and its original packaging, tags, and labels until our team has reviewed your request. For the applicable return window and conditions, refer to our Return &amp; Refund Policy.</p>
    </>,
  },
];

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
