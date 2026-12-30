import type { CSSProperties } from "react";

/** Typed helper for setting CSS custom properties inline, e.g. `style={cssVars({ "--i": 2 })}`. */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;
