import { useState, type ReactNode } from "react";

export interface TooltipProps {
  label: string;
  shortcut?: string;
  children: ReactNode;
}

/** A small card under what it explains, shown while the pointer rests on it. */
export function Tooltip({ label, shortcut, children }: TooltipProps) {
  const [shown, setShown] = useState(false);
  return (
    <span
      className="pw-tooltip-anchor"
      onPointerEnter={() => setShown(true)}
      onPointerLeave={() => setShown(false)}
      onFocus={() => setShown(true)}
      onBlur={() => setShown(false)}
    >
      {children}
      {shown && (
        <span role="tooltip" className="pw-tooltip">
          {label}
          {shortcut && <span className="pw-tooltip__shortcut">{shortcut}</span>}
        </span>
      )}
    </span>
  );
}
