import type { ReactNode } from "react";
import { AlertCircleIcon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "../icon";
import { IconButton } from "./Button";

export interface AlertProps {
  /** What went wrong, short. */
  title: string;
  /** What to do about it. */
  detail?: ReactNode;
  /** Buttons that help, such as Try Again: the first primary, the others secondary. */
  actions?: ReactNode;
  onDismiss?: () => void;
}

/** A notice about something that went wrong: a card floating over the page, never a band
 * that moves it. Put it in `Notices`. */
export function Alert({ title, detail, actions, onDismiss }: AlertProps) {
  return (
    <div role="alert" className="pw-alert">
      <Icon icon={AlertCircleIcon} className="pw-alert__mark" />
      <div className="pw-alert__text">
        <div className="pw-alert__title">{title}</div>
        {detail && <div className="pw-alert__detail">{detail}</div>}
        {actions && <div className="pw-alert__actions">{actions}</div>}
      </div>
      {onDismiss && <IconButton icon={Cancel01Icon} label="Dismiss" onClick={onDismiss} />}
    </div>
  );
}

/** Where alerts float: the top-right corner of the nearest positioned container. */
export function Notices({ children }: { children: ReactNode }) {
  return <div className="pw-notices">{children}</div>;
}
