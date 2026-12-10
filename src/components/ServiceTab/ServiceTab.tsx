import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import "./ServiceTab.css";

export interface ServiceTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** The words under the tile, such as "All" or "Services". */
  label: string;
  /** The picture inside the tile. The slot is 48×48 and hides anything larger. */
  icon?: ReactNode;
  /** Whether this entry is the chosen one. The part reports the state and never stores it. */
  selected?: boolean;
  /** Called when the tab is pressed. The part does not keep the selection itself. */
  onSelect?: () => void;
}

/**
 * One entry of a service/category row: a white 62×62 tile holding a picture, and a 16px label under it.
 * Figma "Service tab" 418:3148 (Default) only — the Hover and Selected looks need colours that are not tokens yet
 * (docs/plans/components/ServiceTab.md revision 2, Q-02).
 */
export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  { label, icon, selected = false, onSelect, type = "button", ...rest },
  ref,
) {
  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      className="ds-servicetab"
      data-testid="ds-servicetab"
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="ds-servicetab__tile">
        <span className="ds-servicetab__media">{icon}</span>
      </span>
      <span className="ds-servicetab__label">{label}</span>
    </button>
  );
});