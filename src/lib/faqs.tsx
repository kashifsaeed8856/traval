import type { ReactNode } from "react";

export interface FAQEntry {
  question: string;
  answer: ReactNode;
}

export const faqs: FAQEntry[] = [
  {
    question: "How can I get help with my design and placing the order?",
    answer: <>
      <p>Suppose you have an excellent idea and need a fantastic design to go with it. We allow you to coordinate with our design team to come up with the perfect rendition of your vision. We want you to be delighted; that&apos;s why we don&apos;t place any limits on the number of revisions that you can ask. We are happy to re-work the entire design if you change your mind at any point, so let&apos;s get started and bring your masterpiece to life.</p>
      <p className="mt-3">For custom design sportswear, issues or questions, you can Contact Us or start a live chat session right now by clicking on the Chat icon on the bottom left to get assistance. We also have some Helpful Articles that explain the feature &amp; capabilities of our services.</p>
      <p className="mt-3">Want us to look over the design before you submit it? We are happy to help and point out any issues or give you a thumbs up ????</p>
      <p className="mt-3">If we can assist in any way for your custom sportswear manufacturing, contact us through any support channel that is most convenient for you.</p>
    </>,
  },
  {
    question: "How can I be sure my design will be perfect?",
    answer: <>
      <p>Our design team thoroughly check any designs that you submit via contacting us or File Upload to identify any issues. Provided files for custom manufacturing might include properly centering logos/graphics that might be slightly off, combining color variations, ensuring that any graphics used have a high enough resolution, etc.</p>
      <p className="mt-3">We will always send you final mockups &amp; a detailed document for your final approval before proceeding to production.</p>
      <p className="mt-3">And we go a step further; during the different production steps, we will keep you posted by sending you pictures to have them corrected right away!</p>
    </>,
  },
  {
    question: "Is there a minimum order quantity and do you offer discounts on bulk orders?",
    answer: <>
      <p>There are no minimum order quantities for most of the products that we offer on our website, so you can order one custom-made item at the same price you&apos;d typically pay for a comparable branded product.</p>
      <p className="mt-3">However, certain products have a minimum order quantity because producing one customized product would make it too expensive for end customers. We have had people willing to pay for the extra cost, so contact us for an individual quote if you want to bypass the limitation.</p>
      <p className="mt-3">Yes, we offer bulk quantity discounts so the more you order, the more you will save.</p>
      <p className="mt-3">Learn More about Pricing &amp; Discounts by contacting us!</p>
    </>,
  },
  {
    question: "What will be the cost and how long will it take for the order to be delivered?",
    answer: <>
      <p>Who doesn&apos;t like surprises? Well, we won&apos;t surprise you when it comes to hidden fees, exchange rates, or highly complex pricing structures. So with that in mind, we offer all-inclusive pricing, ensuring that you know exactly how much you would be paying.</p>
      <p className="mt-3">“The Shoppies Custom Sportswear” is the best place for figuring out the cost since all prices, bulk quantity discounts, taxes &amp; shipping are baked right into the system. So Contact Us for what you are looking to order, and we will work out a quotation for you.</p>
      <p className="mt-3">Usually, we ask for 2 to 4 weeks to deliver your order for apparel, but depending on the quantity and our ongoing workload, we might deliver earlier or ask for more time. If you have a certain deadline, we recommend contacting us with your order details to confirm a guaranteed delivery date.</p>
    </>,
  },
  {
    question: "How can I place an order with different products, colors or designs?",
    answer: <>
      <p>The easiest way would be to Contact Us with your requirements and a dedicated team member will help you through the entire process.</p>
      <p className="mt-3">If you&apos;d like to place the order yourself, each product with a design/color variation would need to be ordered separately.</p>
      <p className="mt-3">Different Names &amp; Numbers Do Not constitute a design variation as multiple names/numbers can easily be added through the product options.</p>
      <p className="mt-3">The good thing is that the bulk quantity discount will apply, so you get the best volume price for your entire order.</p>
      <p className="mt-3">If that sounds like a hassle, our Dedicated Team Member will be happy to help you with setting up the designs, choosing the right products, and finalizing your order.</p>
    </>,
  },
  {
    question: "Before I place an order, can I get a sample?",
    answer: <>
      <p>If you are ordering a single item, you can rest assured that our warranty &amp; hassle-free return policy have you covered on the off chance that the delivered product is not to your satisfaction.</p>
      <p className="mt-3">But we do understand that sometimes you have to see, touch or even try on a product before committing to a larger order. We can have a blank sample at your doorstep within a week to ensure that you have complete peace of mind about the fabric quality, stitching, and sizing before finalizing your order.</p>
      <p className="mt-3">Depending on the products and the number of items you would like as blank samples, we will ask for a small non-refundable fee (usually Rs 2000/- per item) that gets deducted from your final order total. So if you paid Rs 2000/- for the samples and your eventual order total is Rs 20,000/-, you would only have to pay Rs 18,000/-.</p>
      <p className="mt-3">For orders larger than 200 pieces or Rs 50,000/-, a printed sample is part of the approval process. But if printed samples are a must before you can proceed, please contact us before placing a regular order through the website, so we can make a note to refund 50% of the cost of the printed samples from your eventual full-size order. So, e.g., if you pay Rs 2000/- for printed samples and your eventual full-size order is Rs 20,000/- only have to pay Rs 18,000/-.</p>
      <p className="mt-3">Contact Us, and one of our service representatives will be happy to arrange shipment of a blank or a printed sample.</p>
    </>,
  },
  {
    question: "I want a style that you don't have on your website, can you help me develop something new?",
    answer: <>
      <p>Absolutely, our ability to customize products is the most prominent part. It is what sets us apart from our competition, who profess to have dedicated manufacturing but fall short when it comes to changing the structure (pattern) of the garment.</p>
      <p className="mt-3">If you have seen a garment somewhere and want something similar, or a fashion designer and want your exact designs brought to life, Contact Us, we are here to help!</p>
      <p className="mt-3">There are, however, a few considerations:</p>
      <p className="mt-3">Firstly, it&apos;s time; depending on the complexity of the product that you want us to develop, we can only give you a time estimate after you have contacted us with the order requirements. Usually, the initial preparation of patterns takes less than a week.</p>
      <p className="mt-3">Secondly, it&apos;s cost; if it&apos;s a unique product and we have nothing similar on our website, we would love to develop it for you free of charge. And if we decide to offer the product on our site, you won&apos;t have to contend with any minimum order quantities. But if it&apos;s a product that&apos;s slightly different from something we already have, we will still develop the pattern free of cost. Still, we may stipulate a minimum order quantity (usually 50 pieces).</p>
      <p className="mt-3">Lastly, it&apos;s copyrighted; we are not in the business of making replicas or infringing on the legal rights of any known brand. If you are unsure if something falls in this category, Contact Us with the details of what you have in mind, and we will let you know what we can do to help.</p>
    </>,
  },
  {
    question: "What kind of fabrics, printing and embroidery options do you offer or recommend?",
    answer: <>
      <p>Our team has years of combined experience working for top brands and understands the fabric requirements for different sports &amp; regions. Without complicating the ordering process, we offer &amp; will select the best possible fabrics and mention them in the details document that you will receive before production begins. That will include the GSM, composition breakdown, and other relevant information that you can approve or ask us to change. Fabric change requests depend on availability and the total size of your order. We can even custom-develop fabric if the order quantity is above 1000 pieces.</p>
      <p className="mt-3">Most of the apparel that we have on offer on our website uses sublimation printing techniques. Sublimation printing allows us to print any design and even incorporate design variations like names/numbers without additional charges or complications. Unlike other places, you won&apos;t have to spend time counting the number of colors or pay extra for adding logos in different areas.</p>
      <p className="mt-3">Some clothing items like sweatshirts, fleeces, and hoodies, etc., sometimes look better with embroidery. Such items are clearly marked, and on their respective pages, you will see pricing information separately.</p>
    </>,
  },
  {
    question: "I have a team/group order, can every individual pay for their own order?",
    answer: <>
      <p>We are glad you asked !!!!</p>
      <p className="mt-3">Yes, we can absolutely do this &amp; more… please visit the contact us page and fill in the form to get your team ordering payment set up.</p>
      <p className="mt-3">Most of the apparel that we have on offer on our website uses sublimation printing techniques. Sublimation printing allows us to print any design and even incorporate design variations like names/numbers without additional charges or complications. Unlike other places, you won&apos;t have to spend time counting the number of colors or pay extra for adding logos in different areas.</p>
      <p className="mt-3">Some clothing items like sweatshirts, fleeces, and hoodies, etc., sometimes look better with embroidery. Such items are clearly marked, and on their respective pages, you will see pricing information separately.</p>
    </>,
  },
  {
    question: "Regular size charts are not always a perfect fit for me, can you do 'made-to-measure' clothing?",
    answer: <>
      <p>Our Size Charts are quite extensive, but if you think they won&apos;t do, Contact Us about our customized initiative, where we offer you “made to measure” fitness &amp; sports clothing at no extra charge!</p>
    </>,
  },
  {
    question: "What if I have a problem with my order?",
    answer: <>
      <p>More than anything else, we want to ‘wow’ you with our quality and service. To ensure that we deliver exactly what we promise, we go through rigorous quality checks and keep you posted on the developments as they happen.</p>
      <p className="mt-3">Even then, if something is not right or up to your standards, we will work with you to make it right. We are happy to send replacements in quick double time or even offer a full refund if the items are in any way faulty.</p>
      <p className="mt-3">We only ask that if there is a fault that is evident on delivery, for example, a name has been misspelled, wrong colors, sizes, or material used, Contact Us immediately. Return the faulty item(s) within 28 days of delivery. The product must be in original condition, with all tags, bags, and labels attached. It would be difficult for us to accept a claim if you report or return your goods after the 28th day of delivery.</p>
      <p className="mt-3">For more information, please see our Return Policy. For any other queries or clarification about this topic kindly Contact Us.</p>
    </>,
  },
];
