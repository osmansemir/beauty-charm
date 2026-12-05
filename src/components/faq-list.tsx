import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";

/** Accessible accordion built on <details>/<summary>. */
function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-lg md:text-xl [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus className="size-5 shrink-0 text-rose transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <p className="pb-5 text-ink-soft">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export default FaqList;
