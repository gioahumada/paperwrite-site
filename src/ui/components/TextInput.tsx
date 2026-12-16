import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cx } from "../utils";

/** A one-line field on the control's ground; it lifts to the surface while typed in. */
export const TextInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function TextInput({ className, ...rest }, ref) {
    return <input ref={ref} className={cx("pw-input", className)} {...rest} />;
  },
);

/** A multi-line monospaced field, for code. */
export const CodeInput = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(function CodeInput({ className, ...rest }, ref) {
  return (
    <textarea ref={ref} spellCheck={false} className={cx("pw-input pw-textarea", className)} {...rest} />
  );
});
