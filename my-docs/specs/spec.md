# Spec: Airbnb Stay Booking Experience

## User stories

### Story 1 — Find a stay on Home (Priority: P1)

As a traveler, I want to land on Home and see search, my upcoming reservation and a grid of stays in Tokyo, so that I can pick a property to look at.

Why P1: it is the entry view and the only way into the other two pages.

Acceptance scenarios:

1. Given the site opens at `/`, When Home loads, Then I see the top bar, the hero "Start Your Trip with Airbnb", the category row (All, Homes, Experiences, Services), the search bar (Where, Check in, Check out, Who), the "Your reservation" cards, the "Stay in Tokyo" list and the footer.
2. Given a listing card in the grid, When I choose it, Then the Listing Detail page opens.

### Story 2 — Inspect a listing (Priority: P1)

As a traveler, I want a property page with photos, description, amenities, sleeping arrangements and a booking card, so that I can judge the stay and its price.

Why P1: the brief names it as one of the three must-have views.

Acceptance scenarios:

1. Given the Home grid, When I open a listing, Then `/listing` shows the gallery, "Asakusa Garden Ryokan", the summary line, the rating, the description, "What this place offers" and "Where you'll sleep".
2. Given the booking card, When I choose "Reserve", Then the Booking Confirmation page opens.

### Story 3 — See the booking confirmed (Priority: P1)

As a traveler, I want a confirmation page that repeats the reservation and the price, so that I know the booking is complete.

Why P1: it closes the three-step flow the brief describes.

Acceptance scenarios:

1. Given `/listing`, When I choose "Reserve", Then `/confirmation` shows "Your booking is confirmed!", the confirmation code, the stay, the address, the host message, and the price details.
2. Given the page, When I choose "Back to home", Then Home opens.

### Story 4 — Move between the three views (Priority: P2)

As a traveler, I want links and buttons that always lead somewhere useful, so that I never reach a dead end.

Acceptance scenarios:

1. Given any page, When I use the header or the footer, Then I stay inside the site and no link opens a broken address.

## Edge cases

- No empty state is planned: the demo data always fills the listing grid.
- A card whose photo fails still shows its text (title, location, rating, dates, price).
- Opening `/confirmation` directly shows the demo booking (chosen in chat).

## Functional requirements

- FR-001: The site MUST serve three pages at `/`, `/listing` and `/confirmation`.
- FR-002: Home MUST show the header, the hero, the category row, the search bar, the "Your reservation" row, the "Stay in Tokyo" section and the footer.
- FR-003: Each listing card MUST show a photo, a title, a location, a rating, a date range and a price (the fields visible in the Figma card).
- FR-004: Choosing a listing card MUST open `/listing`.
- FR-005: `/listing` MUST show the photo gallery, the title, the summary line, the rating, the description, the amenities and the bedrooms, next to a booking card.
- FR-006: Choosing "Reserve" on the booking card MUST open `/confirmation`.
- FR-007: `/confirmation` MUST repeat the stay, the dates, the guests, the confirmation code and the total price, and MUST offer "Back to home" that returns to `/`.
- FR-008: All three pages MUST use the kit's tokens and reusable parts, including the IconButton.

## Key entities

- Listing: photo, title, location, rating, review count, date range, price per night.
- Reservation: confirmation code, listing, check-in and check-out dates, guests, nightly price, number of nights, total price, host message.

## Success criteria

- SC-001: The three views exist at their routes and every link between them works.
- SC-002: `ai:check-page`, `typecheck`, `ds:guard` and `web:build` pass.
- SC-003: The site is reachable on its live address.

## Clarifications

### Session 2026-12-10

- Q: Where do the pages, routes and must-haves come from? → A: The student pasted the project brief in the chat: pages Home `/`, Listing Detail `/listing`, Booking Confirmation `/confirmation`; look and feel "match the Figma design screens closely"; out of scope real payments/backend and native mobile apps.
- Q: Which Figma frames are the three pages? → A: Home `389:2752` (1440×3367), Detail `812:393` (1440×3601), Booking `812:1056` (1440×2234), saved as `my-website/figma/Home.png`, `Detail.png`, `Booking.png`.
- Q: How should the site talk? → A: "Plain travel English from the screens (Recommended)" (chosen in chat) — short, plain travel English using the words already in the screens.
- Q: Which three mood words? → A: "No mood words, follow the screens (Recommended)" (chosen in chat).
- Q: Where does the missing page copy come from? → A: "Use the words in my Figma screens (Recommended)" (chosen in chat) — headings, labels, listing titles, prices, pill labels, footer lists and description paragraphs are copied from Home / Detail / Booking.
- Q: What happens when there are no stays or a photo fails? → A: "No empty state, text-only cards (Recommended)" (chosen in chat).
- Q: Is `/confirmation` reachable directly? → A: "Always shows the demo booking (Recommended)" (chosen in chat).
- Q: What does "View itinerary" do? → A: "Button with no page (Recommended)" (chosen in chat) — a real Button with no destination page.
- Q: Does the Home search bar filter the listings? → A: "Visual only (Recommended)" (chosen in chat).
- Q: Do the category row and the "Stay in Tokyo" pills filter the grid? → A: "Static labels (Recommended)" (chosen in chat).