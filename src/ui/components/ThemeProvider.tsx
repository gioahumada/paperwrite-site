import type { ReactNode } from "react";

export type Appearance = "light" | "dark" | "system";

export interface ThemeProviderProps {
  /** Light, dark, or the system's (the default). */
  appearance?: Appearance;
  children: ReactNode;
}

/** The app's look for what it holds: its font, colors, and light or dark appearance. */
export function ThemeProvider({ appearance = "system", children }: ThemeProviderProps) {
  return (
    <div className="pw-root" data-theme={appearance === "system" ? undefined : appearance}>
      {children}
    </div>
  );
}
