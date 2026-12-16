import { useEffect, useId, type ReactNode } from "react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { IconButton } from "./Button";
import { cx } from "../utils";

export interface DialogProps {
  open: boolean;
  title: string;
  /** One line under the title. */
  description?: string;
  onClose: () => void;
  /** Its buttons, on a band along the bottom. */
  buttons?: ReactNode;
  wide?: boolean;
  children?: ReactNode;
}

/** Every modal: a title with an optional line under it and a close button, its content
 * (which scrolls while the title and buttons stay), and its buttons along the bottom. */
export function Dialog({ open, title, description, onClose, buttons, wide, children }: DialogProps) {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="pw-dialog-overlay" onPointerDown={(event) => event.target === event.currentTarget && onClose()}>
      <div role="dialog" aria-modal aria-labelledby={titleId} className={cx("pw-dialog", wide && "pw-dialog--wide")}>
        <div className="pw-dialog__header">
          <div className="pw-dialog__titles">
            <h2 id={titleId} className="pw-dialog__title">
              {title}
            </h2>
            {description && <p className="pw-dialog__description">{description}</p>}
          </div>
          <IconButton icon={Cancel01Icon} label="Close" onClick={onClose} />
        </div>
        {children && <div className="pw-dialog__body">{children}</div>}
        {buttons && <div className="pw-dialog__footer">{buttons}</div>}
      </div>
    </div>
  );
}
