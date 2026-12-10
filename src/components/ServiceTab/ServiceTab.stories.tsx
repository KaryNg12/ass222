import { createRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { imageUrl } from "@/assets/images";
import { ServiceTab } from "./ServiceTab";
import type { ServiceTabProps } from "./ServiceTab";

const onSelect = fn();
const secondOnSelect = fn();
const rootRef = createRef<HTMLButtonElement>();

const picture = <img src={imageUrl("service-services")} alt="" width={48} height={48} />;

/** The five category pictures from my-assets/images, in the order the Home row shows them. */
const categories = [
  { label: "All", image: "typeall" },
  { label: "Homes", image: "typehomes" },
  { label: "Experiences", image: "typeexperiences" },
  { label: "Services", image: "typeservices" },
  { label: "Hotels", image: "typehotels" },
] as const;

/**
 * The screens place this row on the hero photo, so the story canvas uses the darkest approved surface
 * to keep the white label visible. Figma "Service tab" 418:3148 (Default only).
 */
const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", padding: "calc(var(--spacing) * 6)", display: "flex", gap: "calc(var(--spacing) * 8)" }}><Story /></div>
  </>],
  args: { label: "Services", onSelect },
} satisfies Meta<typeof ServiceTab>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Checks the Figma measurements, the token colours and the accessible name of the resting tab. */
async function checkTab(button: HTMLElement, props: ServiceTabProps) {
  const { label, icon } = props;
  const tile = button.querySelector(".ds-servicetab__tile") as HTMLElement;
  const media = button.querySelector(".ds-servicetab__media") as HTMLElement;
  const text = button.querySelector(".ds-servicetab__label") as HTMLElement;
  await expect(tile).toBeTruthy();
  await expect(text).toBeTruthy();
  const win = button.ownerDocument.defaultView!;
  const css = (element: Element) => win.getComputedStyle(element);
  const spacing = parseFloat(css(button).getPropertyValue("--spacing"));
  await expect(parseFloat(css(button).width)).toBe(spacing * 15);
  await expect(parseFloat(css(button).rowGap || css(button).gap)).toBe(spacing * 3);
  await expect(css(button).flexDirection).toBe("column");
  await expect(parseFloat(css(tile).width)).toBe(spacing * 15.5);
  await expect(parseFloat(css(tile).height)).toBe(spacing * 15.5);
  await expect(css(tile).borderTopLeftRadius).toBe("12px");
  await expect(parseFloat(css(tile).paddingTop)).toBe(spacing * 1.5);
  await expect(css(tile).backgroundColor).toBe("rgb(255, 255, 255)");
  await expect(parseFloat(css(media).width)).toBe(spacing * 12);
  await expect(parseFloat(css(media).height)).toBe(spacing * 12);
  await expect(css(media).overflow).toBe("hidden");
  await expect(text).toHaveTextContent(label);
  await expect(parseFloat(css(text).fontSize)).toBe(16);
  const probe = button.ownerDocument.createElement("span");
  probe.style.color = "var(--color-text)";
  button.parentElement!.append(probe);
  const textColour = win.getComputedStyle(probe).color;
  probe.remove();
  await expect(css(text).color).toBe(textColour);
  await expect(button).toHaveAccessibleName(label);
  if (icon) await expect(media.querySelector("img")).toBeTruthy();
  else await expect(media.querySelector("img")).toBeNull();
}

export const Default: Story = {
  args: { icon: picture },
  render: (args) => <ServiceTab {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    onSelect.mockClear();
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-servicetab");
    await expect(rootRef.current).toBe(button);
    await checkTab(button, args);
    await userEvent.click(button);
    await expect(onSelect).toHaveBeenCalledTimes(1);
    await expect(button).toHaveFocus();
  },
};

/** The same tab with no picture: the 48×48 slot stays empty instead of drawing a placeholder. */
export const WithoutPicture: Story = {
  play: async ({ args, canvasElement }) => {
    await checkTab(within(canvasElement).getByTestId("ds-servicetab"), args);
  },
};

/** Two entries side by side, the second with its own callback: each button reports only its own press. */
export const Row: Story = {
  parameters: { controls: { disable: true } },
  render: () => <>
    <ServiceTab label="Services" icon={picture} onSelect={onSelect} />
    <ServiceTab label="All" onSelect={secondOnSelect} />
  </>,
  play: async ({ canvasElement }) => {
    onSelect.mockClear();
    secondOnSelect.mockClear();
    const buttons = within(canvasElement).getAllByTestId("ds-servicetab");
    await expect(buttons).toHaveLength(2);
    await checkTab(buttons[0]!, { label: "Services", icon: picture });
    await checkTab(buttons[1]!, { label: "All" });
    await userEvent.click(buttons[1]!);
    await expect(secondOnSelect).toHaveBeenCalledTimes(1);
    await expect(onSelect).not.toHaveBeenCalled();
  },
};

/** Keyboard: Tab reaches the tab, Enter and Space press it. */
export const Keyboard: Story = {
  args: { icon: picture },
  play: async ({ canvasElement }) => {
    onSelect.mockClear();
    const button = within(canvasElement).getByTestId("ds-servicetab");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onSelect).toHaveBeenCalledTimes(1);
    await userEvent.keyboard(" ");
    await expect(onSelect).toHaveBeenCalledTimes(2);
  },
};

/** Holds the chosen entry, so the row behaves like a real category switch. */
function CategoryRow() {
  const [active, setActive] = useState<string>("All");
  return <>
    {categories.map(({ label, image }) => (
      <ServiceTab
        key={label}
        label={label}
        selected={active === label}
        icon={<img src={imageUrl(image)} alt="" width={48} height={48} />}
        onSelect={() => setActive(label)}
      />
    ))}
  </>;
}

/** All five category tabs side by side; pressing one moves the selected look to it. */
export const Group: Story = {
  parameters: { controls: { disable: true } },
  render: () => <CategoryRow />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-servicetab");
    await expect(buttons).toHaveLength(5);
    for (const [index, { label, image }] of categories.entries()) {
      const button = buttons[index]!;
      await checkTab(button, { label, icon: picture });
      const img = button.querySelector("img")!;
      await expect(img).toHaveAttribute("src", expect.stringContaining(image));
      await expect(img).toHaveAttribute("alt", "");
      await waitFor(async () => {
        await expect(img.complete).toBe(true);
        await expect(img.naturalWidth).toBe(48);
        await expect(img.naturalHeight).toBe(48);
      });
    }
    await expect(buttons[0]).toHaveAttribute("aria-pressed", "true");
    for (const button of buttons.slice(1)) await expect(button).toHaveAttribute("aria-pressed", "false");

    const win = buttons[0]!.ownerDocument.defaultView!;
    const probe = buttons[0]!.ownerDocument.createElement("span");
    probe.style.color = "var(--color-primary)";
    buttons[0]!.parentElement!.append(probe);
    const primary = win.getComputedStyle(probe).color;
    probe.remove();

    const mediaOf = (button: HTMLElement) => button.querySelector(".ds-servicetab__media") as HTMLElement;
    const labelOf = (button: HTMLElement) => button.querySelector(".ds-servicetab__label") as HTMLElement;
    await expect(win.getComputedStyle(mediaOf(buttons[0]!)).borderTopColor).toBe(primary);
    await expect(win.getComputedStyle(mediaOf(buttons[0]!), "::before").opacity).toBe("0.2");
    await expect(win.getComputedStyle(labelOf(buttons[0]!)).fontWeight).toBe("590");

    await userEvent.click(buttons[3]!);
    await expect(buttons[3]).toHaveAttribute("aria-pressed", "true");
    await expect(buttons[0]).toHaveAttribute("aria-pressed", "false");
    await expect(win.getComputedStyle(mediaOf(buttons[3]!)).borderTopColor).toBe(primary);
    await expect(win.getComputedStyle(mediaOf(buttons[3]!), "::before").opacity).toBe("0.2");
    await expect(win.getComputedStyle(mediaOf(buttons[0]!)).borderTopWidth).toBe("0px");
    await expect(win.getComputedStyle(labelOf(buttons[0]!)).fontWeight).toBe("400");
  },
};