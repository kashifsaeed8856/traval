"use client";

import { useState } from "react";
import Link from "next/link";

type ProductAttribute = { name: string; options: readonly string[] };
type DescriptionDetails = {
  intro: string;
  features: readonly string[];
  fabric: string;
  closing: string;
  recommendations: readonly { name: string; href: string }[];
};
type TabId = "additional_information" | "description" | "shipping-delivery";

const deliveryTimes = [
  { type: "In-stock Products", time: "2-3 Working days" },
  { type: "Customized Products", time: "6-7 Working days" },
  { type: "International Orders", time: "4-10 Working days" },
];

const tabs: { id: TabId; label: string }[] = [
  { id: "additional_information", label: "Additional information" },
  { id: "description", label: "Description" },
  { id: "shipping-delivery", label: "Shipping & Delivery" },
];

export function ProductInformationTabs({
  productName,
  category,
  categoryHref,
  attributes,
  sizes,
  description,
  descriptionDetails,
}: {
  productName: string;
  category: string;
  categoryHref: string;
  attributes?: readonly ProductAttribute[];
  sizes?: readonly string[];
  description?: string;
  descriptionDetails?: DescriptionDetails;
}) {
  const [activeTab, setActiveTab] = useState<TabId>("additional_information");
  const informationRows = attributes?.length
    ? attributes.map((attribute) => ({
      name: attribute.name,
      value: attributes.length === 1 && sizes?.length ? sizes.join(", ") : attribute.options.join(", "),
    }))
    : sizes?.length ? [{ name: "Size", value: sizes.join(", ") }] : [];

  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-10" aria-label="Product information">
      <div role="tablist" aria-label="Product information tabs" className="flex flex-wrap border-b border-zinc-300">
        {tabs.map((tab) => <button
          key={tab.id}
          id={`tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`panel-${tab.id}`}
          onClick={() => setActiveTab(tab.id)}
          className={`min-h-11 border-b-2 px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${activeTab === tab.id ? "border-red-600 text-red-600" : "border-transparent text-zinc-900 hover:text-red-600"}`}
        >{tab.label}</button>)}
      </div>

      <div id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="min-h-24 bg-white px-4 py-5 sm:px-5">
        {activeTab === "additional_information" && (informationRows.length ? <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <tbody>{informationRows.map((row) => <tr key={row.name} className="border border-zinc-300">
              <th scope="row" className="w-40 border-r border-zinc-300 px-3 py-3 font-medium text-zinc-900">{row.name}</th>
              <td className="px-3 py-3 leading-6 text-zinc-600">{row.value}</td>
            </tr>)}</tbody>
          </table>
        </div> : <p className="text-sm leading-6 text-zinc-600">Product details are available from <Link href={categoryHref} className="text-red-600 underline underline-offset-2">{category}</Link>.</p>)}
        {activeTab === "description" && (descriptionDetails ? <div className="max-w-4xl text-sm leading-7 text-zinc-700">
          <p>{descriptionDetails.intro}</p>
          <ul className="mt-4 list-disc space-y-1 pl-6 marker:text-red-600">{descriptionDetails.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <p className="mt-4">{descriptionDetails.fabric}</p>
          <p className="mt-4 font-medium text-zinc-900">{descriptionDetails.closing}</p>
          <h3 className="mt-7 text-base font-semibold text-zinc-950">Also, try</h3>
          <ul className="mt-2 grid gap-1">{descriptionDetails.recommendations.map((item) => <li key={item.href}><a href={item.href} target="_blank" rel="noreferrer" className="text-red-600 underline decoration-red-200 underline-offset-2 hover:text-red-700">{item.name}</a></li>)}</ul>
        </div> : <p className="max-w-4xl whitespace-pre-line text-sm leading-7 text-zinc-600">{description?.trim() || `For details about ${productName}, including customization and availability, contact Salman Sports.`}</p>)}
        {activeTab === "shipping-delivery" && <div className="max-w-4xl">
          <div className="grid gap-3 text-sm leading-6">{deliveryTimes.map((item) => <p key={item.type}><span className="block font-semibold text-zinc-900">{item.time}</span><span className="block text-zinc-600">Delivery time for {item.type}</span></p>)}</div>
          <p className="mt-4 text-sm leading-6 text-zinc-600">For other countries or customized orders, <a href="https://wa.link/nx3dft" target="_blank" rel="noreferrer" className="font-medium text-red-600 underline underline-offset-2">message us on WhatsApp</a> or email info@salmansports.com.</p>
        </div>}
      </div>
    </section>
  );
}
