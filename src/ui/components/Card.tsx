import type { ReactNode } from "react";

/** A group's name over its card, as Settings names them. */
export function CardHeading({ children }: { children: ReactNode }) {
  return <div className="pw-card-heading">{children}</div>;
}

/** A group's rows in one card, a hairline between them. */
export function Card({ children }: { children: ReactNode }) {
  return <div className="pw-card">{children}</div>;
}

/** A faint line under a card about what its rows do. */
export function CardHint({ children }: { children: ReactNode }) {
  return <div className="pw-card-hint">{children}</div>;
}

export interface RowProps {
  /** A mark before the label: an icon or a logo. */
  mark?: ReactNode;
  label: ReactNode;
  /** What goes at its end: a switch, a choice, a button. */
  children?: ReactNode;
}

/** A row of a card: a mark, a label on one line, and its control at the end; every row as
 * tall as the others. */
export function Row({ mark, label, children }: RowProps) {
  return (
    <div className="pw-row">
      {mark}
      <span className="pw-row__label">{label}</span>
      {children}
    </div>
  );
}
