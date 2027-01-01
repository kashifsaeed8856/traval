"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, LockKeyhole } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { formatPKR } from "@/lib/price-format";
import { useCartStore } from "@/store/cart-store";

const fieldClass = "h-11 w-full rounded-sm border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-600";
const labelClass = "grid gap-1.5 text-xs font-medium text-zinc-800";
const countryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const countryNameFormatter = new Intl.DisplayNames(["en"], { type: "region" });
const countryNames = countryCodes
  .map((code) => countryNameFormatter.of(code))
  .filter((name): name is string => Boolean(name))
  .sort((a, b) => a.localeCompare(b));

export function CheckoutPageContent() {
  const items = useCartStore((state) => state.items);
  const [hydrated, setHydrated] = useState(false);
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Pakistan");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [showApartment, setShowApartment] = useState(false);
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"bank" | "cod">("bank");
  const [addNote, setAddNote] = useState(false);
  const [notes, setNotes] = useState("");
  const [couponOpen, setCouponOpen] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  useEffect(() => {
    void useCartStore.persist.rehydrate().finally(() => setHydrated(true));
  }, []);

  const subtotalKnown = items.every((item) => typeof item.price === "number");
  const subtotal = subtotalKnown ? items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0) : null;

  function sendOrderRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;
    const productLines = items.map((item) => `• ${item.title} × ${item.quantity}${typeof item.price === "number" ? ` — ${formatPKR(item.price * item.quantity)}` : " — price to confirm"}`).join("\n");
    const message = [
      "Salman Sports order request",
      "",
      productLines,
      "",
      `Subtotal: ${subtotal === null ? "Please confirm" : formatPKR(subtotal)}`,
      `Email: ${email.trim()}`,
      `Name: ${firstName.trim()} ${lastName.trim()}`,
      `Country/Region: ${country}`,
      `Address: ${address.trim()}`,
      apartment.trim() ? `Apartment/Suite: ${apartment.trim()}` : "",
      `City: ${city.trim()}`,
      `State/County: ${region.trim()}`,
      postalCode.trim() ? `Postal code: ${postalCode.trim()}` : "",
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      `Preferred payment: ${paymentMethod === "bank" ? "Direct bank transfer (details to confirm)" : "Cash on delivery (availability to confirm)"}`,
      couponApplied && coupon.trim() ? `Coupon to check: ${coupon.trim()}` : "",
      notes.trim() ? `Order note: ${notes.trim()}` : "",
      "Please confirm availability, shipping charges, and the final amount before placing the order.",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/923434422398?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  if (!hydrated) return <main aria-busy="true" className="mx-auto min-h-[55vh] max-w-7xl animate-pulse px-5 py-10 sm:px-8 lg:px-10"><div className="h-9 w-64 rounded bg-zinc-200" /><div className="mt-8 h-80 rounded-2xl bg-zinc-100" /></main>;

  if (items.length === 0) return (
    <main className="mx-auto flex min-h-[55vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
      <h1 className="text-3xl font-black text-zinc-950">Your cart is empty</h1>
      <p className="mt-3 text-sm text-zinc-500">Add an item before starting checkout.</p>
      <Link href="/sportswear" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-red-600 px-7 text-sm font-bold text-white hover:bg-red-700"><ArrowLeft aria-hidden="true" className="size-4" /> Browse sportswear</Link>
    </main>
  );

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-11">
        <form onSubmit={sendOrderRequest} className="order-2 min-w-0 lg:order-1">
          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="mb-3 text-sm font-semibold text-zinc-950">Contact information</h2>
            <label className={labelClass}>Email address<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className={fieldClass} /></label>
            <p className="mt-1.5 text-[11px] text-zinc-500">We’ll use this email for order updates.</p>
          </section>

          <section aria-labelledby="billing-heading" className="mt-8">
            <h2 id="billing-heading" className="mb-3 text-sm font-semibold text-zinc-950">Billing address</h2>
            <div className="grid gap-2">
              <label className={labelClass}>Country/Region
                <span className="relative block"><select value={country} onChange={(event) => setCountry(event.target.value)} className={`${fieldClass} appearance-none pr-10`}><option value="">Select a country/region</option>{countryNames.map((name) => <option key={name} value={name}>{name}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" /></span>
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className={labelClass}>First name<input required autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="First name" className={fieldClass} /></label>
                <label className={labelClass}>Last name<input required autoComplete="family-name" value={lastName} onChange={(event) => setLastName(event.target.value)} placeholder="Last name" className={fieldClass} /></label>
              </div>
              <label className={labelClass}>Address<input required autoComplete="address-line1" value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Address" className={fieldClass} /></label>
              {!showApartment ? <button type="button" onClick={() => setShowApartment(true)} className="w-fit text-xs text-zinc-600 transition-colors hover:text-blue-700">+ Add apartment, suite, etc.</button> : <label className={labelClass}>Apartment, suite, etc. <span className="font-normal text-zinc-400">(optional)</span><input autoComplete="address-line2" value={apartment} onChange={(event) => setApartment(event.target.value)} placeholder="Apartment, suite, etc." className={fieldClass} /></label>}
              <div className="grid gap-2 sm:grid-cols-2">
                <label className={labelClass}>City<input required autoComplete="address-level2" value={city} onChange={(event) => setCity(event.target.value)} placeholder="City" className={fieldClass} /></label>
                <label className={labelClass}>State/County<input required autoComplete="address-level1" value={region} onChange={(event) => setRegion(event.target.value)} placeholder="State/County" className={fieldClass} /></label>
                <label className={labelClass}>Postal code <span className="font-normal text-zinc-400">(optional)</span><input autoComplete="postal-code" value={postalCode} onChange={(event) => setPostalCode(event.target.value)} placeholder="Postal code" className={fieldClass} /></label>
                <label className={labelClass}>Phone <span className="font-normal text-zinc-400">(optional)</span><input type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone" className={fieldClass} /></label>
              </div>
            </div>
          </section>

          <fieldset className="mt-8">
            <legend className="mb-3 text-sm font-semibold text-zinc-950">Payment options</legend>
            <label className={`flex cursor-pointer items-start gap-3 border px-3 py-3 text-xs ${paymentMethod === "bank" ? "border-zinc-500" : "border-zinc-300"}`}>
              <input type="radio" name="payment-method" value="bank" checked={paymentMethod === "bank"} onChange={() => setPaymentMethod("bank")} className="mt-0.5 accent-zinc-800" />
              <span><span className="block font-medium text-zinc-800">Direct bank transfer</span>{paymentMethod === "bank" && <span className="mt-2 block leading-5 text-zinc-500">Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.</span>}</span>
            </label>
            <label className={`flex cursor-pointer items-start gap-3 border border-t-0 px-3 py-3 text-xs ${paymentMethod === "cod" ? "border-zinc-500" : "border-zinc-300"}`}>
              <input type="radio" name="payment-method" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="mt-0.5 accent-zinc-800" />
              <span><span className="block font-medium text-zinc-800">Cash on delivery</span>{paymentMethod === "cod" && <span className="mt-2 block leading-5 text-zinc-500">Pay with cash upon delivery.</span>}</span>
            </label>
          </fieldset>

          <div className="mt-6">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-700"><input type="checkbox" checked={addNote} onChange={(event) => setAddNote(event.target.checked)} className="size-4 accent-blue-600" />Add a note to your order</label>
            {addNote && <textarea aria-label="Order note" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Add a note (optional)" className={`${fieldClass} mt-3 h-auto resize-y py-3`} />}
          </div>

          <div className="mt-5 border-t border-zinc-200 pt-4">
            <p className="text-[11px] leading-5 text-zinc-500">By proceeding with your purchase you agree to our Terms and Conditions and Privacy Policy</p>
            <p className="mt-2 flex items-start gap-2 text-[11px] leading-5 text-zinc-500"><LockKeyhole aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />Place Order opens a WhatsApp order request. No payment is collected here; shipping and final payment instructions are confirmed with you.</p>
            <button type="submit" className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-red-600 px-5 text-sm font-bold text-white transition-colors hover:bg-red-700">Place Order <ArrowRight aria-hidden="true" className="size-4" /></button>
          </div>
        </form>

        <aside aria-labelledby="order-summary-heading" className="order-1 overflow-hidden rounded-sm border border-zinc-300 bg-white lg:sticky lg:top-28 lg:order-2">
          <h2 id="order-summary-heading" className="border-b border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-800">Order summary</h2>
          <ul className="divide-y divide-zinc-200 px-4">
            {items.map((item) => <li key={item.id} className="flex items-center gap-3 py-3"><span className="relative size-12 shrink-0 overflow-hidden rounded bg-zinc-50"><Image src={item.image} alt="" fill sizes="48px" className="object-contain p-1" /></span><span className="min-w-0 flex-1"><span className="line-clamp-2 block text-xs font-medium text-zinc-800">{item.title}</span><span className="mt-1 block text-[11px] text-zinc-500">Qty {item.quantity}</span></span><span className="shrink-0 text-[11px] text-zinc-700">{typeof item.price === "number" ? formatPKR(item.price * item.quantity) : "Confirm"}</span></li>)}
          </ul>
          <div className="border-y border-zinc-200">
            <button type="button" aria-expanded={couponOpen} onClick={() => setCouponOpen((open) => !open)} className="flex w-full items-center justify-between px-4 py-3 text-xs text-zinc-600 hover:text-zinc-950">Add coupons <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${couponOpen ? "rotate-180" : ""}`} /></button>
            {couponOpen && <div className="px-4 pb-3"><label htmlFor="checkout-coupon" className="sr-only">Enter code</label><div className="flex gap-2"><input id="checkout-coupon" value={coupon} onChange={(event) => { setCoupon(event.target.value); setCouponApplied(false); }} placeholder="Enter code" className="h-10 min-w-0 flex-1 rounded-sm border border-zinc-300 px-3 text-xs outline-none focus:border-red-600" /><button type="button" disabled={!coupon.trim()} onClick={() => setCouponApplied(true)} className="min-w-20 rounded-sm bg-red-600 px-4 text-xs font-bold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300">Apply</button></div><p className="mt-1.5 text-[10px] leading-4 text-zinc-500">{couponApplied ? "Code included for confirmation with your order." : "Any discount will be confirmed with your order request."}</p></div>}
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-xs"><span className="text-zinc-600">Subtotal</span><span className="text-zinc-700">{subtotal === null ? "Confirm" : formatPKR(subtotal)}</span></div>
          <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-4 text-sm"><span className="font-semibold text-zinc-900">Total</span><span className="font-bold text-zinc-950">{subtotal === null ? "Confirm on WhatsApp" : formatPKR(subtotal)}</span></div>
          <p className="border-t border-zinc-100 px-4 py-3 text-[10px] leading-4 text-zinc-500">Shipping is confirmed with your delivery details before the order is placed.</p>
        </aside>
      </div>
    </main>
  );
}
