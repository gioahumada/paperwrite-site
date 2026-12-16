import { useRef, type HTMLAttributes, type ReactNode } from "react";
import { cx, useDismiss } from "../utils";

export interface PopoverProps extends HTMLAttributes<HTMLDivElement> {
  /** Runs when the pointer goes down outside it, or on Escape. */
  onDismiss: () => void;
  children: ReactNode;
}

/** A surface floating over the page: menus, lists, and palettes. It unfolds from where
 * it was opened. */
export function Popover({ onDismiss, className, children, ...rest }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, onDismiss);
  return (
    <div ref={ref} className={cx("pw-popover", className)} {...rest}>
      {children}
    </div>
  );
}

export type DropDownSide = "end" | "start" | "up";

export interface DropDownProps {
  /** What opens it; it sits under it. */
  trigger: ReactNode;
  open: boolean;
  onDismiss: () => void;
  /** Lined up with the trigger's right edge (end), left edge (start), or above it (up), for
   * triggers along the bottom of the window. */
  side?: DropDownSide;
  children: ReactNode;
}

/** A popover under its trigger, over everything else. */
export function DropDown({ trigger, open, onDismiss, side = "end", children }: DropDownProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useDismiss(ref, onDismiss, open);
  return (
    <span ref={ref} className="pw-anchor">
      {trigger}
      {open && (
        <div
          className={cx(
            "pw-dropdown pw-popover",
            side === "start" && "pw-dropdown--start",
            side === "up" && "pw-dropdown--up",
          )}
        >
          {children}
        </div>
      )}
    </span>
  );
}
