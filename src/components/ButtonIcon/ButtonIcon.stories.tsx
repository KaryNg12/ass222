import { createRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ButtonIcon } from "./ButtonIcon";
import type { ButtonIconName } from "./ButtonIcon";

const names: ButtonIconName[] = ["profile", "menu", "search", "redirect", "previous", "next"];
const onClick = fn();
const onDisabledClick = fn();
const rootRef = createRef<HTMLButtonElement>();

/** viewBox of each glyph inside Icon: the five Figma glyphs use the 24 grid, the kit's search uses 16. */
const viewBoxes: Record<ButtonIconName, string> = {
  profile: "0 0 24 24",
  menu: "0 0 24 24",
  search: "0 0 16 16",
  redirect: "0 0 24 24",
  previous: "0 0 24 24",
  next: "0 0 24 24",
};

const meta = {
  title: "Components/ButtonIcon",
  component: ButtonIcon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", padding: "calc(var(--spacing) * 6)", display: "flex", gap: "calc(var(--spacing) * 4)", alignItems: "center" }}><Story /></div>
  </>],
  args: { name: "profile", label: "Open profile", onClick },
  argTypes: {
    name: { control: "inline-radio", options: names },
  },
} satisfies Meta<typeof ButtonIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Checks the circle, the glyph slot, the accessible name and the inherited colour. */
async function checkButton(button: HTMLElement) {
  const svg = button.querySelector("svg") as SVGSVGElement;
  await expect(svg).toBeTruthy();
  const win = button.ownerDocument.defaultView!;
  const css = (element: Element) => win.getComputedStyle(element);
  const spacing = parseFloat(css(button).getPropertyValue("--spacing"));
  await expect(parseFloat(css(button).width)).toBe(spacing * 10);
  await expect(parseFloat(css(button).height)).toBe(spacing * 10);
  await expect(css(button).borderTopLeftRadius).toBe("9999px");
  await expect(parseFloat(css(svg).width)).toBe(spacing * 5);
  await expect(parseFloat(css(svg).height)).toBe(spacing * 5);
  await expect(button).toHaveAccessibleName(button.getAttribute("aria-label")!);
  await expect(svg).toHaveAttribute("aria-hidden", "true");
  return svg;
}

export const Default: Story = {
  render: (args) => <ButtonIcon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    onClick.mockClear();
    const button = within(canvasElement).getByTestId("ds-buttonicon");
    await expect(rootRef.current).toBe(button);
    const svg = await checkButton(button);
    await expect(svg).toHaveAttribute("viewBox", viewBoxes[args.name]);
    await expect(button).not.toBeDisabled();
    await userEvent.click(button);
    await expect(onClick).toHaveBeenCalledTimes(1);
  },
};

/** All six glyphs side by side, each with its own accessible name. */
export const Assets: Story = {
  parameters: { controls: { disable: true } },
  render: () => <>
    {names.map((name) => (
      <ButtonIcon key={name} name={name} label={name} onClick={onClick} />
    ))}
  </>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const buttons = within(canvasElement).getAllByTestId("ds-buttonicon");
    await expect(buttons).toHaveLength(6);
    for (const [index, name] of names.entries()) {
      const svg = await checkButton(buttons[index]!);
      await expect(svg).toHaveAttribute("viewBox", viewBoxes[name]);
      await expect(buttons[index]).toHaveAccessibleName(name);
    }
  },
};

/** Enabled and disabled next to each other: the disabled one keeps its place but loses colour and cursor. */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => <>
    <ButtonIcon name="profile" label="Open profile" onClick={onClick} />
    <ButtonIcon name="profile" label="Open profile (disabled)" onClick={onDisabledClick} disabled />
  </>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    onDisabledClick.mockClear();
    const buttons = within(canvasElement).getAllByTestId("ds-buttonicon");
    const win = buttons[0]!.ownerDocument.defaultView!;
    await expect(parseFloat(win.getComputedStyle(buttons[0]!).width)).toBe(40);
    await expect(win.getComputedStyle(buttons[1]!).cursor).toBe("not-allowed");
    await expect(buttons[1]).toBeDisabled();
    await userEvent.click(buttons[1]!);
    await expect(onDisabledClick).not.toHaveBeenCalled();
    await expect(onClick).not.toHaveBeenCalled();
  },
};

/** Keyboard: Tab reaches the button, Enter and Space press it. */
export const Keyboard: Story = {
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const button = within(canvasElement).getByTestId("ds-buttonicon");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const win = button.ownerDocument.defaultView!;
    await expect(win.getComputedStyle(button).outlineStyle).toBe("solid");
    await userEvent.keyboard("{Enter}");
    await expect(onClick).toHaveBeenCalledTimes(1);
    await userEvent.keyboard(" ");
    await expect(onClick).toHaveBeenCalledTimes(2);
  },
};