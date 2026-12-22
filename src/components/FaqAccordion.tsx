"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/data";

type FaqAccordionProps = {
  items: FaqItem[];
  idPrefix: string;
  defaultOpenFirst?: boolean;
  showQBadge?: boolean;
};

export function FaqAccordion({
  items,
  idPrefix,
  defaultOpenFirst = false,
  showQBadge = false,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpenFirst ? 0 : null
  );

  return (
    <div className="space-y-2.5">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="bg-white rounded-xl border border-sky-100 shadow-sm overflow-hidden">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${idPrefix}-faq-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-navy hover:bg-slate-50/70 transition-colors"
            >
              {showQBadge ? (
                <span className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded bg-teal-soft text-teal-brand text-[10px] font-bold flex items-center justify-center shrink-0">
                    Q
                  </span>
                  <span>{faq.question}</span>
                </span>
              ) : (
                <span>{faq.question}</span>
              )}
              <span className="text-lg font-bold text-slate-400 leading-none">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div
                id={`${idPrefix}-faq-${idx}`}
                className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
