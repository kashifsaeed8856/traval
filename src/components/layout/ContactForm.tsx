"use client";

import { all } from "country-codes-list";
import { Check, ChevronDown, UploadCloud } from "lucide-react";
import type { FormEvent } from "react";
import { useRef, useState } from "react";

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

export function ContactForm({ designSubmission = false }: { designSubmission?: boolean }) {
  const [selectedCountryCode, setSelectedCountryCode] = useState(defaultCountry.code);
  const [isCountryListOpen, setIsCountryListOpen] = useState(false);
  const [referenceFiles, setReferenceFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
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
    const attachmentText = referenceFiles.length
      ? `Reference files (attach these in your email app): ${referenceFiles.map((file) => file.name).join(", ")}`
      : "";
    const body = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone.startsWith("+") ? phone : `+${selectedCountry.callingCode} ${phone}`}`,
      "",
      message || "No additional message provided.",
      ...(attachmentText ? ["", attachmentText] : []),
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
        Message {designSubmission && <span className="text-red-600">*</span>}
        <textarea className="mt-2 min-h-28 w-full resize-y rounded-2xl border border-zinc-400 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/15 placeholder:text-zinc-400" name="message" required={designSubmission} />
      </label>

      {designSubmission && (
        <div>
          <label htmlFor="design-reference-files" className={labelClassName}>Upload any reference graphic <span className="font-normal text-zinc-500">| Use .zip for multiple files (Max size 20 MB)</span></label>
          <input
            ref={fileInputRef}
            id="design-reference-files"
            className="sr-only"
            type="file"
            multiple
            accept=".doc,.docx,.pdf,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.gif,.zip"
            onChange={(event) => {
              const selectedFiles = Array.from(event.currentTarget.files ?? []);
              const totalSize = selectedFiles.reduce((total, file) => total + file.size, 0);
              if (totalSize > 20 * 1024 * 1024) {
                setFileError("Selected files exceed the 20 MB total limit.");
                setReferenceFiles([]);
                event.currentTarget.value = "";
                return;
              }
              setFileError("");
              setReferenceFiles(selectedFiles);
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-400 bg-white px-4 py-4 text-center text-xs text-zinc-600 transition-colors hover:border-zinc-500 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            <UploadCloud aria-hidden="true" className="size-5 text-zinc-500" />
            <span>{referenceFiles.length ? referenceFiles.map((file) => file.name).join(", ") : "PDF, DOC/DOCX, XLS/CSV, JPG/JPEG, PNG, GIF, ZIP"}</span>
          </button>
          {fileError && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{fileError}</p>}
          {referenceFiles.length > 0 && <p className="mt-2 text-xs leading-5 text-zinc-500">Attach these selected files in your email app before sending.</p>}
        </div>
      )}

      {designSubmission && (
        <div className="flex min-h-[80px] w-full max-w-[367px] items-center justify-between border border-[#d7d7d7] bg-[#fafafa] px-3" role="status" aria-label="Cloudflare verification success">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-[#218b4e] text-white">
              <Check aria-hidden="true" className="size-6 stroke-[3.5]" />
            </span>
            <span className="text-base text-zinc-900">Success!</span>
          </div>
          <div className="flex flex-col items-end leading-none">
            <svg aria-hidden="true" viewBox="0 0 54 25" className="h-[24px] w-[54px] text-[#f48120]" fill="currentColor">
              <circle cx="17" cy="16" r="8" />
              <circle cx="28" cy="11" r="10" />
              <circle cx="40" cy="16" r="7" />
              <rect x="9" y="16" width="38" height="7" rx="3.5" />
            </svg>
            <span className="mt-0.5 text-[10px] font-black tracking-[0.17em] text-black">CLOUDFLARE</span>
            <span className="mt-1 text-[9px] text-zinc-700">
              <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer" className="underline hover:text-zinc-950">Privacy</a>
              <span aria-hidden="true"> · </span>
              <a href="https://developers.cloudflare.com/turnstile/get-started/" target="_blank" rel="noreferrer" className="underline hover:text-zinc-950">Help</a>
            </span>
          </div>
        </div>
      )}

      <button type="submit" className="min-h-12 w-full rounded-md bg-[#f41c26] px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-red-600">Send</button>
    </form>
  );
}
