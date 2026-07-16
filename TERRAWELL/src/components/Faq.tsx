import { faq } from "@/data/faq";
import { IconPlus } from "@/components/Icons";

/** Accessible FAQ accordion built on native details/summary. */
export function Faq() {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {faq.map((item) => (
        <details key={item.question} className="faq group px-6 sm:px-8">
          <summary className="flex items-center justify-between gap-6 py-5 text-left">
            <span className="text-[15.5px] font-semibold text-navy-950">
              {item.question}
            </span>
            <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-navy-800">
              <IconPlus className="h-4 w-4" />
            </span>
          </summary>
          <p className="pb-6 pr-10 text-[14.5px] leading-relaxed text-slate">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
