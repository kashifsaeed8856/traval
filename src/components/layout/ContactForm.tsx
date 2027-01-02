"use client";

import { all } from "country-codes-list";
import { ChevronDown } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

const countryOptions = all()
  .filter((country) => country.countryCallingCode)
  .map((country) => ({
    code: country.countryCode,
    name: country.countryNameEn,
    callingCode: country.countryCallingCode,
    flag: country.flag,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const defaultCountry = countryOptions.find((country) => country.code === "PK") ?? countryOptions[0];

const fieldClassName = "mt-2 h-11 w-full rounded-full border border-zinc-400 bg-white px-4 text-sm text-zinc-900 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/15 placeholder:text-zinc-400";
const labelClassName = "block text-sm font-medium text-zinc-900";

export function ContactForm() {
  const [selectedCountryCode, setSelectedCountryCode] = useState(defaultCountry.code);
  const [isCountryListOpen, setIsCountryListOpen] = useState(false);
  const selectedCountry = countryOptions.find((country) => country.code === selectedCountryCode) ?? defaultCountry;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone.startsWith("+") ? phone : `+${selectedCountry.callingCode} ${phone}`}`,
      "",
      message || "No additional message provided.",
    ].join("\n");

    window.location.href = `mailto:info@salmansports.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClassName}>
          First Name <span className="text-red-600">*</span>
          <input autoComplete="given-name" className={fieldClassName} name="firstName" placeholder="First Name" required />
        </label>
        <label className={labelClassName}>
          Last Name <span className="text-red-600">*</span>
          <input autoComplete="family-name" className={fieldClassName} name="lastName" placeholder="Last Name" required />
        </label>
      </div>

      <label className={labelClassName}>
        Email <span className="text-red-600">*</span>
        <input autoComplete="email" className={fieldClassName} name="email" placeholder="Email" required type="email" />
      </label>

      <label className={labelClassName}>
        Phone <span className="text-red-600">*</span>
        <div className="relative mt-2">
          <div className="flex h-11 w-full overflow-hidden rounded-full border border-zinc-400 bg-white transition focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/15">
            <button
              type="button"
              aria-label={`Choose country calling code, currently ${selectedCountry.name} plus ${selectedCountry.callingCode}`}
              aria-expanded={isCountryListOpen}
              aria-controls="country-calling-code-list"
              onClick={() => setIsCountryListOpen((open) => !open)}
              className="flex min-w-[96px] shrink-0 cursor-pointer items-center justify-center gap-2 border-r border-zinc-300 px-3 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-red-600"
            >
              <span aria-hidden="true" className={`fi fi-${selectedCountry.code.toLowerCase()} text-[17px]`} />
              <span>+{selectedCountry.callingCode}</span>
              <ChevronDown aria-hidden="true" className="size-3 text-zinc-500" />
            </button>
            <input autoComplete="tel-national" className="min-w-0 flex-1 bg-transparent px-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400" name="phone" placeholder="Phone" required type="tel" />
          </div>

          {isCountryListOpen && (
            <div id="country-calling-code-list" role="listbox" aria-label="Country calling codes" className="absolute left-0 top-[calc(100%+8px)] z-30 w-[376px] max-w-[calc(100vw-40px)] overflow-hidden rounded-sm border border-zinc-300 bg-white shadow-[0_7px_16px_rgba(0,0,0,0.2)]">
              <div className="max-h-[248px] overflow-y-auto">
                {countryOptions.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    role="option"
                    aria-selected={country.code === selectedCountryCode}
                    onClick={() => {
                      setSelectedCountryCode(country.code);
                      setIsCountryListOpen(false);
                    }}
                    className={`flex min-h-[43px] w-full cursor-pointer items-center gap-2.5 px-3 text-left text-[15px] transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-red-600 ${country.code === selectedCountryCode ? "bg-zinc-100 font-medium text-zinc-700" : "text-zinc-700"}`}
                  >
                    <span aria-hidden="true" className={`fi fi-${country.code.toLowerCase()} text-[17px]`} />
                    <span className="min-w-0 flex-1 truncate">{country.name}</span>
                    <span className="shrink-0 text-zinc-500">+{country.callingCode}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </label>

      <label className={labelClassName}>
        Subject <span className="text-red-600">*</span>
        <input className={fieldClassName} name="subject" placeholder="Subject" required />
      </label>

      <label className={labelClassName}>
        Message
        <textarea className="mt-2 min-h-28 w-full resize-y rounded-2xl border border-zinc-400 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/15 placeholder:text-zinc-400" name="message" />
      </label>

      <button type="submit" className="min-h-12 w-full rounded-md bg-[#f41c26] px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-red-600">Send</button>
    </form>
  );
}
