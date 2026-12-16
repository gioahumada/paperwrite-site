import { useState, type ReactNode } from "react";
import { UnfoldMoreIcon } from "@hugeicons/core-free-icons";
import { Icon } from "../icon";
import { DropDown } from "./Popover";
import { Menu, MenuItem } from "./Menu";

export interface SelectOption {
  value: string;
  label: string;
  /** A mark before the label, such as a logo. */
  mark?: ReactNode;
}

export interface SelectButtonProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  /** A mark shown in the button before the chosen label. */
  mark?: ReactNode;
  label?: string;
}

/** A choice that opens a list of the others, as the agent and model lists do. */
export function SelectButton({ options, value, onChange, mark, label }: SelectButtonProps) {
  const [open, setOpen] = useState(false);
  const chosen = options.find((option) => option.value === value);
  return (
    <DropDown
      open={open}
      onDismiss={() => setOpen(false)}
      trigger={
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={label}
          className="pw-select"
          onClick={() => setOpen(!open)}
        >
          {mark ?? chosen?.mark}
          <span className="pw-select__label">{chosen?.label ?? value}</span>
          <Icon icon={UnfoldMoreIcon} small className="pw-select__chevron" />
        </button>
      }
    >
      <Menu label={label}>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            label={option.label}
            mark={option.mark}
            checked={option.value === value}
            onSelect={() => {
              onChange(option.value);
              setOpen(false);
            }}
          />
        ))}
      </Menu>
    </DropDown>
  );
}
