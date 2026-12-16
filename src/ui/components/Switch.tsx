export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  /** What it turns on, for screen readers when no label sits beside it. */
  label?: string;
}

/** On and off: a graphite track when on, a raised thumb. */
export function Switch({ checked, onChange, disabled, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      className="pw-switch"
      onClick={() => onChange(!checked)}
    >
      <span className="pw-switch__thumb" />
    </button>
  );
}
