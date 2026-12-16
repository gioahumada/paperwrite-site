import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

export type { IconSvgElement };

export interface IconProps {
  /** An icon of the free Hugeicons set (`@hugeicons/core-free-icons`), as the app uses. */
  icon: IconSvgElement;
  small?: boolean;
  className?: string;
}

/** An icon at the app's sizes, tinted with the text color around it. */
export function Icon({ icon, small, className }: IconProps) {
  const classes = ["pw-icon", small && "pw-icon--small", className].filter(Boolean).join(" ");
  return <HugeiconsIcon icon={icon} className={classes} strokeWidth={1.5} aria-hidden />;
}
