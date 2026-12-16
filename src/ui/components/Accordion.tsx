import { useId, useState, type ReactNode } from "react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "../icon";

export interface AccordionItem {
  question: string;
  answer: ReactNode;
}

/** Questions that fold open one at a time, in a card of rows: the arrow points right when
 * folded and down when open, as the app's folds do. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="pw-card pw-accordion">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.question} className="pw-accordion__item">
            <button
              type="button"
              id={`${id}-q${index}`}
              aria-expanded={expanded}
              aria-controls={`${id}-a${index}`}
              className="pw-accordion__question"
              onClick={() => setOpen(expanded ? null : index)}
            >
              <Icon icon={ArrowRight01Icon} small className="pw-accordion__arrow" />
              <span>{item.question}</span>
            </button>
            <div
              id={`${id}-a${index}`}
              role="region"
              aria-labelledby={`${id}-q${index}`}
              className="pw-accordion__fold"
              data-open={expanded}
              aria-hidden={!expanded}
            >
              {/* The fold clips; the answer inside keeps its padding, so it slides open
                  whole instead of jumping at the end. */}
              <div className="pw-accordion__clip">
                <div className="pw-accordion__answer">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
