import type { ReactNode } from "react";
import { Icon, type IconSvgElement } from "../icon";
import { cx } from "../utils";

export interface NavItemProps {
  label: string;
  icon?: IconSvgElement;
  /** Faint text at the row's end, such as a count. */
  detail?: ReactNode;
  selected?: boolean;
  muted?: boolean;
  onSelect?: () => void;
}

/** A navigation row: no border or box, only a soft background on hover or when selected. */
export function NavItem({ label, icon, detail, selected, muted, onSelect }: NavItemProps) {
  return (
    <button
      type="button"
      aria-current={selected ? "page" : undefined}
      className={cx("pw-nav-item", muted && "pw-nav-item--muted")}
      onClick={onSelect}
    >
      {icon && <Icon icon={icon} />}
      <span className="pw-nav-item__label">{label}</span>
      {detail && <span className="pw-nav-item__detail">{detail}</span>}
    </button>
  );
}

/** A small muted name over a group of rows, as "Projects" in the sidebar. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="pw-section-label">{children}</div>;
}
