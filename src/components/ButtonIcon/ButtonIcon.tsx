import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Icon } from "@/components/Icon";
import "./ButtonIcon.css";

export type ButtonIconName = "profile" | "menu" | "search" | "redirect" | "previous" | "next";

export interface ButtonIconProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Which glyph to show. The six names come from the Figma "Button Icon" set 420:8330. */
  name: ButtonIconName;
  /** What the button does. It is the accessible name and the tooltip. */
  label: string;
}

/**
 * A round 40px button that shows one of the six Figma glyphs.
 * The glyph itself is drawn by the shared Icon part; this part owns the circle and the states.
 * It duplicates the role of IconButton by the student's decision (docs/plans/components/ButtonIcon.md, Q-01).
 */
export const ButtonIcon = forwardRef<HTMLButtonElement, ButtonIconProps>(function ButtonIcon(
  { name, label, type = "button", ...rest },
  ref,
) {
  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      className="ds-buttonicon"
      data-testid="ds-buttonicon"
      aria-label={label}
      title={label}
    >
      <Icon name={name} size="lg" />
    </button>
  );
});