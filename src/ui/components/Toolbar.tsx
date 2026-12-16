import type { ReactNode } from "react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { Icon, type IconSvgElement } from "../icon";
import { Tooltip } from "./Tooltip";

/** A bar of buttons over what's open, its groups centered. */
export function Toolbar({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div role="toolbar" aria-label={label} className="pw-toolbar">
      {children}
    </div>
  );
}

/** A hairline between a toolbar's groups. */
export function ToolbarDivider() {
  return <span role="separator" className="pw-toolbar__divider" />;
}

export interface SplitButtonProps {
  icon: IconSvgElement;
  label: string;
  /** What the arrow beside it offers. */
  menuLabel: string;
  onClick: () => void;
  onMenu: () => void;
}

/** An action with a menu of choices beside it, as the editor's chart button. */
export function SplitButton({ icon, label, menuLabel, onClick, onMenu }: SplitButtonProps) {
  return (
    <span className="pw-split">
      <Tooltip label={label}>
        <button type="button" aria-label={label} className="pw-icon-button" onClick={onClick}>
          <Icon icon={icon} />
        </button>
      </Tooltip>
      <Tooltip label={menuLabel}>
        <button
          type="button"
          aria-label={menuLabel}
          aria-haspopup="menu"
          className="pw-icon-button pw-split__arrow"
          onClick={onMenu}
        >
          <Icon icon={ArrowDown01Icon} small />
        </button>
      </Tooltip>
    </span>
  );
}
