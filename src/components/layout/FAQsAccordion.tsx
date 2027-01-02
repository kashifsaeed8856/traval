"use client";

import { useState, type ReactNode } from "react";

export interface FAQEntry {
  question: string;
  answer: ReactNode;
}

export function FAQsAccordion({ items }: { items: FAQEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section aria-label="Frequently asked questions" className="max-w-4xl divide-y divide-zinc-200 border-y border-zinc-200">
      {items.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const questionId = `faq-question-${index}`;
        const answerId = `faq-answer-${index}`;

        return (
          <div key={question} className="py-1">
            <button
              id={questionId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={`flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-[14px] font-bold leading-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${isOpen ? "text-[#f41c26]" : "text-black"}`}
              style={{ fontFamily: "Lato, sans-serif" }}
            >
              <span>{question}</span>
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-zinc-300 text-lg font-normal text-zinc-700">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div id={answerId} role="region" aria-labelledby={questionId} hidden={!isOpen} className="pb-6 pr-10 text-[14px] font-normal leading-6 text-[#7a7a7a]" style={{ fontFamily: "Lato, sans-serif" }}>
              {answer}
            </div>
          </div>
        );
      })}
    </section>
  );
}
