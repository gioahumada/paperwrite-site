import { useLayoutEffect, useRef, useState } from "react";

export interface SegmentedControlProps {
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
  label?: string;
}

/** A few choices side by side; a raised highlight slides to the chosen one. */
export function SegmentedControl({ options, selected, onSelect, label }: SegmentedControlProps) {
  const segments = useRef<Array<HTMLButtonElement | null>>([]);
  const [place, setPlace] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const segment = segments.current[selected];
    if (segment) setPlace({ left: segment.offsetLeft, width: segment.offsetWidth });
  }, [selected, options]);
  return (
    <div role="radiogroup" aria-label={label} className="pw-segmented">
      {place && <span className="pw-segmented__selection" style={place} />}
      {options.map((option, index) => (
        <button
          key={option}
          ref={(element) => {
            segments.current[index] = element;
          }}
          type="button"
          role="radio"
          aria-checked={index === selected}
          className="pw-segmented__segment"
          onClick={() => onSelect(index)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
