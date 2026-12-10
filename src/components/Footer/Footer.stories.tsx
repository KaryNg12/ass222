import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Footer } from "./Footer";
import type { FooterCity, FooterSection, FooterTab } from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=389-2752";

/* Demo data — the copy is the Figma source's own copy (node 389:2752, variant 3341:3003).
   The hrefs are demo values: the Figma source does not name link targets.
   Only the "Popular" tab has cities in the design, so the other tabs stay empty. */
const popularCities: FooterCity[] = [
  { city: "Washington", rentalType: "Apartment rentals", href: "#washington" },
  { city: "West Palm Beach", rentalType: "Cottage rentals", href: "#west-palm-beach" },
  { city: "Savannah", rentalType: "Villa rentals", href: "#savannah" },
  { city: "Manhattan", rentalType: "Vacation rentals", href: "#manhattan" },
  { city: "Kansas City", rentalType: "Apartment rentals", href: "#kansas-city" },
  { city: "Destin", rentalType: "House rentals", href: "#destin" },
  { city: "Amsterdam", rentalType: "Cabin rentals", href: "#amsterdam" },
  { city: "St. Petersburg", rentalType: "Vacation rentals", href: "#st-petersburg" },
  { city: "Las Vegas", rentalType: "House rentals", href: "#las-vegas" },
  { city: "Cartagena", rentalType: "Villa rentals", href: "#cartagena" },
  { city: "Milan", rentalType: "Condo rentals", href: "#milan" },
  { city: "Pocono Mountains", rentalType: "Monthly Rentals", href: "#pocono-mountains" },
  { city: "Sacramento", rentalType: "Apartment rentals", href: "#sacramento" },
  { city: "Jersey City", rentalType: "House rentals", href: "#jersey-city" },
  { city: "Broken Bow", rentalType: "Cottage rentals", href: "#broken-bow" },
  { city: "Osaka", rentalType: "House rentals", href: "#osaka" },
  { city: "Sarasota", rentalType: "House rentals", href: "#sarasota" },
];

const tabs: FooterTab[] = [
  { id: "popular", label: "Popular", cities: popularCities },
  { id: "arts-culture", label: "Arts & culture", cities: [] },
  { id: "beach", label: "Beach", cities: [] },
  { id: "mountains", label: "Mountains", cities: [] },
  { id: "outdoors", label: "Outdoors", cities: [] },
  { id: "things-to-do", label: "Things to do", cities: [] },
  { id: "travel-tips", label: "Travel tips & inspiration", cities: [] },
  { id: "airbnb-friendly", label: "Airbnb-friendly apartments", cities: [] },
];

const sections: FooterSection[] = [
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "#help-center" },
      { label: "Get help with a safety issue", href: "#get-help-with-a-safety-issue" },
      { label: "AirCover", href: "#aircover" },
      { label: "Travel insurance", href: "#travel-insurance" },
      { label: "Anti-discrimination", href: "#anti-discrimination" },
      { label: "Disability support", href: "#disability-support" },
      { label: "Cancellation options", href: "#cancellation-options" },
      { label: "Report neighborhood concern", href: "#report-neighborhood-concern" },
    ],
  },
  {
    heading: "Hosting",
    links: [
      { label: "Airbnb your home", href: "#airbnb-your-home" },
      { label: "Airbnb your hotel", href: "#airbnb-your-hotel" },
      { label: "Airbnb your experience", href: "#airbnb-your-experience" },
      { label: "Airbnb your service", href: "#airbnb-your-service" },
      { label: "AirCover for Hosts", href: "#aircover-for-hosts" },
      { label: "Earnings Protection", href: "#earnings-protection" },
      { label: "Hosting resources", href: "#hosting-resources" },
      { label: "Community Center", href: "#community-center" },
      { label: "Hosting responsibly", href: "#hosting-responsibly" },
      { label: "Airbnb-friendly apartments", href: "#airbnb-friendly-apartments" },
      { label: "Join a free hosting class", href: "#join-a-free-hosting-class" },
      { label: "Find a co‑host", href: "#find-a-co-host" },
      { label: "Refer a host", href: "#refer-a-host" },
    ],
  },
  {
    heading: "Airbnb",
    links: [
      { label: "2026 Summer Release", href: "#2026-summer-release" },
      { label: "Newsroom", href: "#newsroom" },
      { label: "Careers", href: "#careers" },
      { label: "Investors", href: "#investors" },
      { label: "Gift cards", href: "#gift-cards" },
      { label: "Airbnb.org emergency stays", href: "#airbnb-org-emergency-stays" },
    ],
  },
];

/* Tab order in the source: 0 Popular · 1 Arts & culture · 2 Beach · 3 Mountains ·
   4 Outdoors · 5 Things to do · 6 Travel tips & inspiration · 7 Airbnb-friendly apartments.
   Button order: 0 Show more · 1 language · 2 currency.
   The play functions locate elements by testid, role and position — never by a label that only
   exists in this story's data — and then assert the source copy with toHaveTextContent. */
const TAB_POPULAR = 0;
const TAB_BEACH = 2;
const TAB_MOUNTAINS = 3;
const TAB_LAST = 7;
const BUTTON_SHOW_MORE = 0;
const BUTTON_LANGUAGE = 1;
const BUTTON_CURRENCY = 2;

/** Index access under `noUncheckedIndexedAccess`: fail loudly instead of testing `undefined`. */
function at<T>(list: T[], index: number): T {
  const item = list[index];
  if (!item) throw new Error(`Expected an element at index ${index}, got none.`);
  return item;
}

const meta = {
  title: "Components/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "The site footer: an “Inspiration for future getaways” tab block above the link columns and the bottom bar (legal links, language, currency, social links).",
      },
    },
  },
  args: {
    heading: "Inspiration for future getaways",
    tabs,
    defaultTab: "popular",
    onTabChange: fn(),
    showMoreLabel: "Show more",
    onShowMore: fn(),
    sections,
    copyright: "© 2026 Airbnb, Inc.",
    legalLinks: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Your Privacy Choices", href: "#your-privacy-choices", privacyIcon: true },
    ],
    languageLabel: "English (US)",
    onLanguageClick: fn(),
    currencySymbol: "¥",
    currencyCode: "JPY",
    onCurrencyClick: fn(),
    socialLinks: [
      { network: "facebook", href: "#facebook" },
      { network: "twitter", href: "#twitter" },
      { network: "instagram", href: "#instagram" },
    ],
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The base variant `3341:3003` at its source copy: 8 tabs, 17 city links + Show more,
 *  27 column links, 3 legal links, language, currency, 3 social links. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-footer");
    await expect(root).toBeInTheDocument();

    // 17 city + 27 column + 3 legal + 3 social links, all real anchors with an href.
    const links = canvas.getAllByRole("link");
    await expect(links).toHaveLength(50);
    for (const link of links) await expect(link).toHaveAttribute("href");

    // "Popular" (index 0) is the selected tab in the source; the others are not.
    const allTabs = canvas.getAllByRole("tab");
    await expect(allTabs).toHaveLength(8);
    await expect(at(allTabs, TAB_POPULAR)).toHaveAttribute("aria-selected", "true");
    await expect(at(allTabs, TAB_BEACH)).toHaveAttribute("aria-selected", "false");
    await expect(at(allTabs, TAB_POPULAR)).toHaveTextContent("Popular");
    await expect(at(allTabs, TAB_BEACH)).toHaveTextContent("Beach");

    // One panel is visible; the rest stay hidden.
    const visible = canvas.getAllByRole("tabpanel", { hidden: true }).filter((p) => !p.hidden);
    await expect(visible).toHaveLength(1);

    await expect(root).toHaveTextContent("Inspiration for future getaways");
    await expect(root).toHaveTextContent("© 2026 Airbnb, Inc.");
    await expect(root).toHaveTextContent("English (US)");
    await expect(root).toHaveTextContent("JPY");

    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(3);
    await expect(buttons[BUTTON_SHOW_MORE]).toHaveTextContent("Show more");
    await expect(buttons[BUTTON_LANGUAGE]).toHaveTextContent("English (US)");
    await expect(buttons[BUTTON_CURRENCY]).toHaveTextContent("JPY");
  },
};

/** Clicking a tab moves the selection and reports the id; the arrow keys do the same. */
export const TabSwitch: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const allTabs = canvas.getAllByRole("tab");
    const beach = at(allTabs, TAB_BEACH);

    await userEvent.click(beach);
    await expect(beach).toHaveAttribute("aria-selected", "true");
    await expect(allTabs[TAB_POPULAR]).toHaveAttribute("aria-selected", "false");
    await expect(args.onTabChange).toHaveBeenCalledWith("beach");

    // Roving tabindex: only the selected tab is reachable with the Tab key.
    await expect(beach).toHaveAttribute("tabindex", "0");
    await expect(allTabs[TAB_POPULAR]).toHaveAttribute("tabindex", "-1");

    beach.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(allTabs[TAB_MOUNTAINS]).toHaveAttribute("aria-selected", "true");
    await expect(allTabs[TAB_MOUNTAINS]).toHaveTextContent("Mountains");
    await expect(args.onTabChange).toHaveBeenCalledWith("mountains");
  },
};

/** Show more, language and currency are real buttons that each call their own callback. */
export const Actions: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");

    await userEvent.click(at(buttons, BUTTON_SHOW_MORE));
    await expect(args.onShowMore).toHaveBeenCalledTimes(1);

    await userEvent.click(at(buttons, BUTTON_LANGUAGE));
    await expect(args.onLanguageClick).toHaveBeenCalledTimes(1);

    await userEvent.click(at(buttons, BUTTON_CURRENCY));
    await expect(args.onCurrencyClick).toHaveBeenCalledTimes(1);
  },
};

/** Keyboard: the arrow keys move the selection inside the tab list and move focus with it. */
export const KeyboardFocus: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const allTabs = canvas.getAllByRole("tab");
    const popular = at(allTabs, TAB_POPULAR);

    popular.focus();
    await expect(popular).toHaveFocus();

    // Wraps around to the last tab.
    await userEvent.keyboard("{ArrowLeft}");
    const last = at(allTabs, TAB_LAST);
    await expect(last).toHaveFocus();
    await expect(last).toHaveAttribute("aria-selected", "true");
    await expect(last).toHaveTextContent("Airbnb-friendly apartments");
    await expect(args.onTabChange).toHaveBeenCalledWith("airbnb-friendly");

    await userEvent.keyboard("{ArrowRight}");
    await expect(popular).toHaveFocus();
    await expect(popular).toHaveAttribute("aria-selected", "true");
  },
};

/* Figma 의 State variant(hover, focus, disabled)는 prop 이 아니다.
   이 부품은 원본에 hover·disabled 시각이 없어 CSS 는 :focus-visible 링만 그린다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
