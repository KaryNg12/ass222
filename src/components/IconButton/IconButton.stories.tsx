/* @ds-generated cdb47e7dc12c5b50 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: IconButton (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import { Fragment } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "./IconButton";

/** Figma 8547035… / f867f51…: the person-in-circle glyph the L buttons show. */
const PersonCircleIcon = () => (
  <svg viewBox="0 0 19 19" fill="none" aria-hidden>
    <path
      d="M18.25 9.5C18.25 14.3325 14.3325 18.25 9.5 18.25C4.66751 18.25 0.75 14.3325 0.75 9.5C0.75 4.66751 4.66751 0.75 9.5 0.75C14.3325 0.75 18.25 4.66751 18.25 9.5Z"
      stroke="currentColor"
      strokeWidth={1.5}
    />
    <path
      d="M16.0375 15.5125C15.05 13.7563 13.375 12.45 11.375 11.9312V11.4813C12.4937 10.8313 13.25 9.63125 13.25 8.25C13.25 6.18125 11.5687 4.5 9.5 4.5C7.43125 4.5 5.75 6.18125 5.75 8.25C5.75 9.6375 6.50625 10.8375 7.625 11.4813V11.9312C5.65 12.4437 3.98125 13.725 2.9875 15.4563"
      stroke="currentColor"
      strokeWidth={1.5}
    />
  </svg>
);

/** Figma 0ceafff…: the chevron the S button shows. */
const ChevronLeftIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" aria-hidden>
    <path
      d="M7.5 10.5L3.2625 6.2625C3.1938 6.1924 3.1553 6.0982 3.1553 6C3.1553 5.9018 3.1938 5.8076 3.2625 5.7375L7.5 1.5"
      stroke="currentColor"
      strokeWidth={1.5}
    />
  </svg>
);

const arrowArgs = { variant: "secondary", size: "sm", icon: <ChevronLeftIcon />, label: "Go back" } as const;
const caption = { color: "var(--color-text-secondary)", fontSize: "var(--text-body-2)" };
/** Review-only ring for the Matrix: 2px white gap + 2px #222222 ring, drawn around the cell. */
const reviewRing = {
  display: "inline-flex",
  borderRadius: "var(--radius-full)",
  padding: "calc(var(--spacing) * 0.5)",
  background: "var(--color-surface)",
  boxShadow: "0 0 0 calc(var(--spacing) * 0.5) var(--color-border-focus)",
} as const;
const columns = ["Default", "Hover", "Pressed", "Focus", "Disabled"] as const;
const gridRows = [
  { name: "Primary", variant: "primary" as const, size: "lg" as const, icon: <PersonCircleIcon /> },
  { name: "Secondary", variant: "secondary" as const, size: "lg" as const, icon: <PersonCircleIcon /> },
  { name: "Arrow", variant: "secondary" as const, size: "sm" as const, icon: <ChevronLeftIcon /> },
];

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ background: "var(--color-bg)", width: "100%", minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <Story />
      </div>
    ),
  ],
  args: { label: "Open profile", icon: <PersonCircleIcon />, variant: "primary", size: "lg", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary"] },
    size: { control: "inline-radio", options: ["sm", "lg"] },
    icon: { control: false },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Primary · L (414:1896, 414:1903, 414:1910, 414:1924, 414:1917) ──

export const PrimaryDefault: Story = {
  name: "Primary · Default",
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    // The click proves the callback; blur afterwards so the resting story shows no focus ring.
    (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();
  },
};

export const PrimaryHover: Story = {
  name: "Primary · Hover",
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const PrimaryPressed: Story = {
  name: "Primary · Pressed",
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.pointer([{ target: canvas.getByTestId("ds-iconbutton"), keys: "[MouseLeft>]" }]);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const PrimaryFocus: Story = {
  name: "Primary · Focus",
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByTestId("ds-iconbutton")).toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const PrimaryDisabled: Story = {
  name: "Primary · Disabled",
  args: { variant: "primary", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-iconbutton")).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// ── Secondary · L (393:9506, 393:9504, 393:9505, 393:9502, 393:9503) ──

export const SecondaryDefault: Story = {
  name: "Secondary · Default",
  args: { variant: "secondary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    // The click proves the callback; blur afterwards so the resting story shows no focus ring.
    (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();
  },
};

export const SecondaryHover: Story = {
  name: "Secondary · Hover",
  args: { variant: "secondary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const SecondaryPressed: Story = {
  name: "Secondary · Pressed",
  args: { variant: "secondary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.pointer([{ target: canvas.getByTestId("ds-iconbutton"), keys: "[MouseLeft>]" }]);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const SecondaryFocus: Story = {
  name: "Secondary · Focus",
  args: { variant: "secondary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByTestId("ds-iconbutton")).toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const SecondaryDisabled: Story = {
  name: "Secondary · Disabled",
  args: { variant: "secondary", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-iconbutton")).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// ── Arrow · S (402:69, 402:73, 402:77, 402:81, 402:87) ──

export const ArrowDefault: Story = {
  name: "Arrow · Default",
  args: arrowArgs,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    // The click proves the callback; blur afterwards so the resting story shows no focus ring.
    (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();
  },
};

export const ArrowHover: Story = {
  name: "Arrow · Hover",
  args: arrowArgs,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const ArrowPressed: Story = {
  name: "Arrow · Pressed",
  args: arrowArgs,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.pointer([{ target: canvas.getByTestId("ds-iconbutton"), keys: "[MouseLeft>]" }]);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const ArrowFocus: Story = {
  name: "Arrow · Focus",
  args: arrowArgs,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByTestId("ds-iconbutton")).toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const ArrowDisabled: Story = {
  name: "Arrow · Disabled",
  args: { ...arrowArgs, disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-iconbutton")).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** 3 × 5 grid of real buttons: every cell is a native `<button>` that reports its click in Actions.
    Hover, Pressed and Focus are produced by using the cell itself (pointer, mouse-down, Tab);
    only the Disabled column is natively disabled. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto repeat(5, minmax(0, 88px))",
        gap: "calc(var(--spacing) * 3)",
        alignItems: "center",
        justifyItems: "center",
      }}
    >
      <span />
      {columns.map((column) => (
        <span key={column} style={caption}>
          {column}
        </span>
      ))}
      {gridRows.map((row) => (
        <Fragment key={row.name}>
          <span style={{ ...caption, justifySelf: "start" }}>{row.name}</span>
          {columns.map((column) => {
            const stateStyle =
              column === "Hover" || column === "Pressed"
                ? row.variant === "primary"
                  ? {
                      backgroundColor: column === "Hover" ? "var(--color-primary-hover)" : "var(--color-primary-active)",
                      backgroundImage:
                        column === "Hover" ? "var(--gradient-selfmake-2)" : "var(--gradient-selfmake-3)",
                    }
                  : {
                      backgroundColor:
                        row.size === "sm" ? "var(--color-surface-muted)" : "var(--color-surface-muted-hover)",
                    }
                : undefined;
            return (
              <span key={column} style={column === "Focus" ? reviewRing : undefined}>
                <IconButton
                  {...args}
                  variant={row.variant}
                  size={row.size}
                  icon={row.icon}
                  label={`${row.name} ${column.toLowerCase()}`}
                  disabled={column === "Disabled"}
                  style={stateStyle}
                />
              </span>
            );
          })}
        </Fragment>
      ))}
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-iconbutton");
    await expect(buttons).toHaveLength(15);
    await userEvent.click(buttons[0]!);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    // The click proves the callback; blur afterwards so the Default cell stays clean.
    (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();
    await expect(buttons[4]).toBeDisabled();
    await expect(buttons[9]).toBeDisabled();
    await expect(buttons[14]).toBeDisabled();
  },
};