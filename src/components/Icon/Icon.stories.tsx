import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "../IconButton";
import { Icon } from "./Icon";
import type { IconName, IconSize, IconTone, IconProps } from "./Icon";

const names: IconName[] = ["add", "close", "search", "profile", "menu", "redirect", "previous", "next"];
const sizes: IconSize[] = ["sm", "md", "lg", "xl"];
const tones: IconTone[] = ["inherit", "default", "secondary"];
const sizeSteps: Record<IconSize, number> = { sm: 3, md: 4, lg: 5, xl: 6 };
const rootRef = createRef<SVGSVGElement>();
const onClick = fn();
const onDisabledClick = fn();

/** Figma originals from docs/plans/components/Icon.md §6. Starter glyphs stay on the 16 grid. */
const glyphFacts: Record<IconName, { viewBox: string; paths: number; d: string[]; strokeWidth: string; round: boolean; transform?: string }> = {
  add: { viewBox: "0 0 16 16", paths: 1, d: ["M8 3v10M3 8h10"], strokeWidth: "1.6", round: true },
  close: { viewBox: "0 0 16 16", paths: 1, d: ["M4 4l8 8M12 4l-8 8"], strokeWidth: "1.5", round: true },
  search: { viewBox: "0 0 16 16", paths: 1, d: ["M10.5 10.5L14 14"], strokeWidth: "1.5", round: true },
  profile: {
    viewBox: "0 0 24 24",
    paths: 2,
    d: [
      "M20.75 10.75C20.75 16.2728 16.2728 20.75 10.75 20.75C5.22715 20.75 0.75 16.2728 0.75 10.75C0.75 5.22715 5.22715 0.75 10.75 0.75C16.2728 0.75 20.75 5.22715 20.75 10.75Z",
      "M18.595 17.965C17.41 15.8575 15.4 14.29 13 13.6675V13.1275C14.3425 12.3475 15.25 10.9075 15.25 9.25C15.25 6.7675 13.2325 4.75 10.75 4.75C8.2675 4.75 6.25 6.7675 6.25 9.25C6.25 10.915 7.1575 12.355 8.5 13.1275V13.6675C6.13 14.2825 4.1275 15.82 2.935 17.8975",
    ],
    strokeWidth: "1.5",
    round: false,
    transform: "translate(1.25 1.25)",
  },
  menu: {
    viewBox: "0 0 24 24",
    paths: 1,
    d: ["M0 6.46429H20M0 12.1786H20M0 0.75H20"],
    strokeWidth: "1.5",
    round: false,
    transform: "translate(2 5.5357)",
  },
  redirect: {
    viewBox: "0 0 24 24",
    paths: 1,
    d: ["M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21"],
    strokeWidth: "1.5",
    round: false,
  },
  previous: {
    viewBox: "0 0 24 24",
    paths: 1,
    d: ["M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2"],
    strokeWidth: "1.5",
    round: false,
  },
  next: {
    viewBox: "0 0 24 24",
    paths: 1,
    d: ["M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22"],
    strokeWidth: "1.5",
    round: false,
  },
};

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { name: "add" },
  argTypes: {
    name: { control: "inline-radio", options: names },
    size: { control: "inline-radio", options: sizes },
    tone: { control: "inline-radio", options: tones },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Checks the approved original's geometry and ARIA, and the standalone size and color worked out from tokens. */
async function checkIcon(element: SVGSVGElement, props: IconProps) {
  const { name, size = "md", tone = "inherit", decorative = true, label } = props;
  const facts = glyphFacts[name];
  await expect(element).toHaveAttribute("viewBox", facts.viewBox);
  await expect(element).toHaveAttribute("fill", "currentColor");
  await expect(element).toHaveAttribute("focusable", "false");
  await expect(element).not.toHaveAttribute("tabindex");
  await expect(element).not.toHaveAttribute("transform");
  if (decorative) {
    await expect(element).toHaveAttribute("aria-hidden", "true");
    await expect(element).not.toHaveAttribute("role");
    await expect(element).not.toHaveAttribute("aria-label");
  } else {
    await expect(element).not.toHaveAttribute("aria-hidden");
    await expect(element).toHaveAttribute("role", "img");
    await expect(element).toHaveAccessibleName(label!);
  }
  const paths = [...element.querySelectorAll("path")];
  await expect(paths).toHaveLength(facts.paths);
  for (const [index, path] of paths.entries()) {
    await expect(path).toHaveAttribute("d", facts.d[index]);
    await expect(path).toHaveAttribute("stroke", "currentColor");
    await expect(path).toHaveAttribute("stroke-width", facts.strokeWidth);
    if (facts.round) await expect(path).toHaveAttribute("stroke-linecap", "round");
    else await expect(path).not.toHaveAttribute("stroke-linecap");
    await expect(path).not.toHaveAttribute("transform");
  }
  const group = element.querySelector("g");
  if (facts.transform) {
    await expect(group).toBeTruthy();
    await expect(group).toHaveAttribute("transform", facts.transform);
  } else {
    await expect(group).toBeNull();
  }
  if (name === "search") {
    const circle = element.querySelector("circle")!;
    await expect(element.querySelectorAll("circle")).toHaveLength(1);
    for (const [attr, value] of Object.entries({ cx: "7", cy: "7", r: "4.5", stroke: "currentColor", "stroke-width": "1.5", fill: "none" })) {
      await expect(circle).toHaveAttribute(attr, value);
    }
    await expect(paths[0]).not.toHaveAttribute("fill");
  } else {
    await expect(element.querySelector("circle")).toBeNull();
    for (const path of paths) await expect(path).toHaveAttribute("fill", "none");
  }
  const win = element.ownerDocument.defaultView!;
  const actual = win.getComputedStyle(element);
  const spacing = parseFloat(actual.getPropertyValue("--spacing"));
  const expectedSize = spacing * sizeSteps[size];
  await expect(parseFloat(actual.width)).toBe(expectedSize);
  await expect(parseFloat(actual.height)).toBe(expectedSize);
  const probe = element.ownerDocument.createElement("span");
  probe.style.color = tone === "inherit" ? "inherit" : `var(--color-text${tone === "secondary" ? "-secondary" : ""})`;
  probe.style.backgroundColor = "var(--color-bg)";
  element.parentElement!.append(probe);
  try {
    await expect(actual.color).toBe(win.getComputedStyle(probe).color);
    await expect(win.getComputedStyle(element.ownerDocument.body).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
  }
  finally { probe.remove(); }
}

export const Default: Story = {
  render: (args) => <Icon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("ds-icon") as unknown as SVGSVGElement;
    await expect(rootRef.current).toBe(element);
    await checkIcon(element, args);
    if (args.decorative !== false) await expect(canvas.queryByRole("img")).toBeNull();
  },
};

export const Close: Story = {
  args: { name: "close" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Search: Story = {
  args: { name: "search" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

/** The five glyphs taken from the student's Figma part, shown at their own 24px size. */
export const FigmaGlyphs: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 4)", alignItems: "center" }}>
    {(["profile", "menu", "redirect", "previous", "next"] as const).map((name) => <Icon key={name} name={name} size="xl" />)}
  </div>,
  play: async ({ canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(5);
    const figmaNames = ["profile", "menu", "redirect", "previous", "next"] as const;
    for (const [index, name] of figmaNames.entries()) {
      await checkIcon(elements[index] as unknown as SVGSVGElement, { name, size: "xl" });
    }
  },
};

export const Assets: Story = {
  render: (args) => <div style={{ display: "flex", flexWrap: "wrap", gap: "calc(var(--spacing) * 3)" }}>
    {names.map((name) => <Icon key={name} {...args} name={name} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(names.length);
    for (const [index, name] of names.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, name });
  },
};

export const Sizes: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <Icon key={size} {...args} size={size} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, size] of sizes.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, size });
  },
};

export const Tones: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", color: "var(--color-text-secondary)" }}>
    {tones.map((tone) => <Icon key={tone} {...args} tone={tone} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, tone] of tones.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, tone });
  },
};

export const Meaningful: Story = {
  args: { name: "search", decorative: false, label: "Search" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    await checkIcon(element, args);
  },
};

/** 8 names × 4 sizes × 3 tones × 2 modes (decorative / meaningful). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
    {names.flatMap((name) => sizes.flatMap((size) => tones.flatMap((tone) => [true, false].map((decorative) => (
      <div key={`${name}-${size}-${tone}-${decorative}`}>
        <Icon name={name} size={size} tone={tone} decorative={decorative} label={decorative ? undefined : `${name} ${size} ${tone}`} />
        {` ${name} / ${size} / ${tone} / ${decorative ? "decorative" : "meaningful"}`}
      </div>
    )))))}
  </div>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(names.length * sizes.length * tones.length * 2);
    await expect(canvas.getAllByRole("img")).toHaveLength(names.length * sizes.length * tones.length);
    let index = 0;
    for (const name of names) for (const size of sizes) for (const tone of tones) for (const decorative of [true, false]) {
      await checkIcon(elements[index++] as unknown as SVGSVGElement, { name, size, tone, decorative, label: decorative ? undefined : `${name} ${size} ${tone}` });
    }
  },
};

/** Wrong input is checked in an isolated server render, so no error screen is left on the normal canvas. */
export const InputContract: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="add" />,
  play: async ({ canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, { name: "add" });
    const invalidNames = ["missing", "toString", "__proto__"];
    for (const name of invalidNames) {
      await expect(() => renderToStaticMarkup(<Icon name={name as IconName} />)).toThrow("name is not registered");
    }
    for (const label of [undefined, "", "   "]) {
      await expect(() => renderToStaticMarkup(<Icon name="search" decorative={false} label={label} />)).toThrow("non-empty label");
    }
    await expect(() => renderToStaticMarkup(<Icon name="add" label="duplicate name" />)).toThrow("label in decorative mode");
    await expect(() => renderToStaticMarkup(<Icon name="close" decorative={false} label="Close" />)).not.toThrow();
  },
};

/** Uses only the existing public IconButton API. The slot size and color, click, Tab and disabled belong to the parent. */
export const WithIconButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {(["sm", "lg"] as const).map((size) => <IconButton key={size} size={size} label={`Search ${size}`} icon={<Icon name="search" />} onClick={onClick} />)}
    <IconButton disabled label="Search (disabled)" icon={<Icon name="search" />} onClick={onDisabledClick} />
    <IconButton label="Previous" icon={<Icon name="previous" />} onClick={onClick} />
  </div>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    onDisabledClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(4);
    await expect(canvas.queryByRole("img")).toBeNull();
    for (const [index, button] of buttons.entries()) {
      const svg = button.querySelector("svg")!;
      const slot = svg.parentElement!;
      const win = button.ownerDocument.defaultView!;
      const expectedSize = parseFloat(win.getComputedStyle(button).getPropertyValue("--spacing")) * (index === 0 ? 3 : 4.75);
      await expect(parseFloat(win.getComputedStyle(svg).width)).toBe(expectedSize);
      await expect(parseFloat(win.getComputedStyle(svg).height)).toBe(expectedSize);
      await expect(svg.getBoundingClientRect().width).toBe(slot.getBoundingClientRect().width);
      await expect(win.getComputedStyle(svg).color).toBe(win.getComputedStyle(button).color);
      await expect(button).toHaveAccessibleName(button.getAttribute("aria-label")!);
      await expect(svg).toHaveAttribute("aria-hidden", "true");
      await expect(svg).not.toHaveAttribute("tabindex");
      await userEvent.click(button);
    }
    await expect(onClick).toHaveBeenCalledTimes(3);
    await expect(onDisabledClick).not.toHaveBeenCalled();
    await expect(buttons[2]).toBeDisabled();
    buttons[0]!.focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[3]).toHaveFocus();
  },
};