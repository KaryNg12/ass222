import { forwardRef, type ReactNode } from "react";
import "./Icon.css";

export type IconName =
  | "add"
  | "close"
  | "search"
  | "profile"
  | "menu"
  | "redirect"
  | "previous"
  | "next";
export type IconSize = "sm" | "md" | "lg" | "xl";
export type IconTone = "inherit" | "default" | "secondary";

export interface IconProps {
  /** One name from a fixed list of icons whose source has been checked. */
  name: IconName;
  /** Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size. */
  size?: IconSize;
  /** With inherit, the icon follows the parent's semantic color. */
  tone?: IconTone;
  /** Decorative icons are hidden from screen readers; meaningful mode (false) requires a label. */
  decorative?: boolean;
  /** The accessible name in meaningful mode. Do not provide it in decorative mode. */
  label?: string;
}

/**
 * Original sources in this repository for the approved spec Icon revision 3.
 * Starter glyphs (viewBox 0 0 16 16), kept unchanged:
 * add: src/components/IconButton/IconButton.stories.tsx
 * close: src/components/Modal/Modal.tsx
 * search: src/components/Search/Search.tsx
 * Student Figma glyphs (viewBox 0 0 24 24), copied path for path from docs/plans/components/Icon.md §6:
 * profile 418:8311, menu 418:8309, redirect 418:8308, previous 418:8307, next 418:8306.
 */
const glyphs: Record<IconName, { viewBox: string; drawing: ReactNode }> = {
  add: {
    viewBox: "0 0 16 16",
    drawing: <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" fill="none" />,
  },
  close: {
    viewBox: "0 0 16 16",
    drawing: <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" />,
  },
  search: {
    viewBox: "0 0 16 16",
    drawing: <>
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </>,
  },
  profile: {
    viewBox: "0 0 24 24",
    drawing: <g transform="translate(1.25 1.25)">
      <path d="M20.75 10.75C20.75 16.2728 16.2728 20.75 10.75 20.75C5.22715 20.75 0.75 16.2728 0.75 10.75C0.75 5.22715 5.22715 0.75 10.75 0.75C16.2728 0.75 20.75 5.22715 20.75 10.75Z" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <path d="M18.595 17.965C17.41 15.8575 15.4 14.29 13 13.6675V13.1275C14.3425 12.3475 15.25 10.9075 15.25 9.25C15.25 6.7675 13.2325 4.75 10.75 4.75C8.2675 4.75 6.25 6.7675 6.25 9.25C6.25 10.915 7.1575 12.355 8.5 13.1275V13.6675C6.13 14.2825 4.1275 15.82 2.935 17.8975" stroke="currentColor" strokeWidth={1.5} fill="none" />
    </g>,
  },
  menu: {
    viewBox: "0 0 24 24",
    drawing: <g transform="translate(2 5.5357)">
      <path d="M0 6.46429H20M0 12.1786H20M0 0.75H20" stroke="currentColor" strokeWidth={1.5} fill="none" />
    </g>,
  },
  redirect: {
    viewBox: "0 0 24 24",
    drawing: <path d="M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21" stroke="currentColor" strokeWidth={1.5} fill="none" />,
  },
  previous: {
    viewBox: "0 0 24 24",
    drawing: <path d="M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2" stroke="currentColor" strokeWidth={1.5} fill="none" />,
  },
  next: {
    viewBox: "0 0 24 24",
    drawing: <path d="M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22" stroke="currentColor" strokeWidth={1.5} fill="none" />,
  },
};

/** A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = "md", tone = "inherit", decorative = true, label },
  ref,
) {
  if (!Object.hasOwn(glyphs, name)) throw new Error(`Icon: name is not registered: ${String(name)}`);
  if (decorative && label !== undefined) throw new Error("Icon: do not provide a label in decorative mode.");
  if (!decorative && (typeof label !== "string" || label.trim().length === 0)) {
    throw new Error("Icon: meaningful mode needs a non-empty label.");
  }

  const glyph = glyphs[name];

  return (
    <svg
      ref={ref}
      className={`ds-icon ds-icon--${size} ds-icon--${tone}`}
      data-testid="ds-icon"
      viewBox={glyph.viewBox}
      fill="currentColor"
      focusable="false"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {glyph.drawing}
    </svg>
  );
});