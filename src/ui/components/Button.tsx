import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconSvgElement } from "../icon";
import { Tooltip } from "./Tooltip";
import { cx } from "../utils";

export type ButtonStyle = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Primary is graphite (never the accent), secondary is raised on the surface, ghost has
   * no box, danger is for actions that remove something. */
  variant?: ButtonStyle;
  icon?: IconSvgElement;
  children?: ReactNode;
}

/** A button: a soft gradient from top to bottom with a hairline edge. */
export function Button({ variant = "secondary", icon, className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={cx("pw-button", `pw-button--${variant}`, className)} {...rest}>
      {icon && <Icon icon={icon} small />}
      {children}
    </button>
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconSvgElement;
  /** What it does, shown on hover and read by screen readers. */
  label: string;
  /** Its shortcut, shown beside the label in the tooltip. */
  shortcut?: string;
  /** Shown pressed, as a panel that's open. */
  active?: boolean;
}

/** A square button holding only an icon: no box until hovered. */
export function IconButton({ icon, label, shortcut, active, className, ...rest }: IconButtonProps) {
  return (
    <Tooltip label={label} shortcut={shortcut}>
      <button
        type="button"
        aria-label={label}
        aria-pressed={active}
        className={cx("pw-icon-button", active && "pw-icon-button--active", className)}
        {...rest}
      >
        <Icon icon={icon} />
      </button>
    </Tooltip>
  );
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonStyle;
  icon?: IconSvgElement;
  children?: ReactNode;
}

/** A link that looks like a button, for what goes elsewhere or downloads. */
export function ButtonLink({ variant = "secondary", icon, className, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={cx("pw-button", `pw-button--${variant}`, className)} {...rest}>
      {icon && <Icon icon={icon} small />}
      {children}
    </a>
  );
}
