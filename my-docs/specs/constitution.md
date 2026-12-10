# Constitution

## Project

- Name: Airbnb Stay Booking Experience
- In one sentence: A desktop stay browsing, listing detail inspection, and booking confirmation web experience matching our Figma screens and UI kit.

## Audience

- Main users: Travelers browsing short-term stays on desktop.
- What they want to do: Compare property details, pricing and availability, and confirm reservations.

## Principles

1. Three connected desktop views — Home, Listing Detail and Booking Confirmation — with navigation between them (from: "Three connected desktop views (Home, Listing Detail, Booking Confirmation) based on the Figma designs with navigation between them").
2. Match the Figma screens closely, with consistent tokens and reusable UI components (from: "Match the Figma design screens closely with consistent tokens, typography, spacing, surface/border/text/accent colors, and interactive states" and "Consistent tokens and reusable UI components (including IconButton)").
3. No real payments and no live backend; the pages show the experience over demo data (from: "Out of scope — Real payment processing or live external backend database").
4. Every page passes the kit checks and the site is deployed live (from: "Passing checks (ai:check-page, typecheck, guard, web build) and live Vercel deployment").

## Voice and tone

- Short, plain travel English, using the words already in the screens (for example "Start Your Trip with Airbnb", "Your booking is confirmed!").

## Look and feel

- Figma file: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw
- Mood words: none — the look is defined by the Figma screens.
- Notes from the documents: the brief says to match the Figma screens; red accent, light grey surfaces and near-black text come from the Figma tokens (`#D33753`, `#F7F7F7`, `#EBEBEB`, `#222222`). No colour is chosen here.

## Out of scope

- Real payment processing or a live external backend database.
- Native mobile apps.

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.