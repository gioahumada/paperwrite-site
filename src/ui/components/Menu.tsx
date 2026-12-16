import type { ReactNode } from "react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon, type IconSvgElement } from "../icon";
import { cx } from "../utils";

/** A menu's rows, in a popover or a drop-down. */
export function Menu({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div role="menu" aria-label={label} className="pw-menu">
      {children}
    </div>
  );
}

export interface MenuItemProps {
  label: string;
  icon?: IconSvgElement;
  /** A mark of its own in place of an icon, such as a provider's logo. */
  mark?: ReactNode;
  shortcut?: string;
  /** Checked, as the current choice in a list. */
  checked?: boolean;
  /** For actions that remove something. */
  danger?: boolean;
  onSelect?: () => void;
}

/** A row of a menu: its icon, label, and shortcut, or a check when it's the choice. */
export function MenuItem({ label, icon, mark, shortcut, checked, danger, onSelect }: MenuItemProps) {
  return (
    <button
      type="button"
      role={checked === undefined ? "menuitem" : "menuitemradio"}
      aria-checked={checked}
      className={cx("pw-menu__item", danger && "pw-menu__item--danger")}
      onClick={onSelect}
    >
      {mark ?? (icon && <Icon icon={icon} />)}
      <span className="pw-menu__label">{label}</span>
      {shortcut && <span className="pw-menu__shortcut">{shortcut}</span>}
      {checked && <Icon icon={Tick02Icon} small className="pw-menu__check" />}
    </button>
  );
}

/** A faint name over a group of rows. */
export function MenuHeading({ children }: { children: ReactNode }) {
  return <div className="pw-menu__heading">{children}</div>;
}

/** A hairline between groups of rows. */
export function MenuSeparator() {
  return <div role="separator" className="pw-menu__separator" />;
}
