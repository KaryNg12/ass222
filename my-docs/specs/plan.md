# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw
- Mood words: none — the look is defined by the Figma screens.

### Token intent

- Main action: the Figma red `Primary` (`#D33753`, hover `#D23755`, pressed `#EB4C60`) — approved in `docs/plans/tokens.md` revision 2.
- Text: near-black `#222222` on `#F7F7F7` pages, secondary `#717171`.
- Notes from the documents: "Match the Figma design screens closely with consistent tokens" (from the brief).

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| IconButton | header profile button, search submit, "back" on Booking | Story 1–4 |
| Footer | the footer on all three pages (inspiration block + link columns + bottom bar) | FR-002, FR-007 |
| Card | listing cards, "Your reservation" cards, the two cards on Booking | FR-003, FR-005 |
| Text | every heading, label and paragraph | Story 1–4 |
| Icon | rating stars and small glyphs | FR-003 |
| Badge | "Guest favourite" and the rating chip on Detail | FR-005 |
| Button | "Reserve", "View itinerary", "Back to home" | FR-006, FR-007 |
| Link | listing-card links, "Show all photos", "Show original", "Show all 17 amenities", footer links | FR-004, FR-005 |
| Tag | the category row and the "Stay in Tokyo" filter pills | FR-002 |
| Search | the "Where / Check in / Check out / Who" search bar | FR-002 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Search and discovery view | Story 1, FR-002–004 |
| Detail | /listing | Listing Detail | Property view with booking card | Story 2, FR-005–006 |
| Booking | /confirmation | Booking Confirmation | Reservation summary and confirmation | Story 3, FR-007 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top bar | Text, Link, IconButton | "Become a Host"; the profile IconButton's accessible name is "Profile" (chosen in chat) |
| Hero | Text | "Start Your Trip with Airbnb" |
| Categories | Tag | "All", "Homes", "Experiences", "Services" — static labels |
| Search bar | Search, IconButton | "Where", "Check in", "Check out", "Who" — visual only |
| Your reservation | Card, Text, Link | "Your reservation" ×4 with the listing name and date range printed on each card, as in the screen |
| Stay in Tokyo | Text, Tag | "Stay in Tokyo" and the pill labels printed in the screen — static |
| Listing grid | Card, Text, Link | 16 cards with title, location, rating, date range and price, exactly as printed in the screen |
| Footer | Footer | the inspiration tabs, link columns and bottom-bar text, exactly as printed in the screen |

#### Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Gallery | Card, Link | "Show all photos" |
| Title block | Text, Badge, Button | "Asakusa Garden Ryokan"; the summary line, rating, "Guest favourite", "Share" and "Save" as printed in the screen |
| Overview | Text, Icon | "Overview", the feature rows and "Hosted by Joy" as printed in the screen |
| Description | Text, Link | the description paragraphs as printed in the screen; "Show original" |
| Amenities | Text, Link | "What this place offers"; "Show all 17 amenities"; the amenity rows as printed in the screen |
| Sleeping | Text, Card | "Where you'll sleep"; "Bedroom 1"; "Bedroom 2" |
| Booking card | Card, Text, Button, Link | "¥12,500"; "Checkin"; "Checkout"; "Guests"; "Reserve"; the price rows; "Report this listing" |

#### Booking (/confirmation)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Heading | IconButton, Text | "Your booking is confirmed!" |
| Confirmation card | Card, Text | "Confirmation code: XMPQKAP2SG"; "Your stay"; "Address"; "Message from host" with the values printed in the screen |
| Summary card | Card, Text, Button | "Asakusa Garden Ryokan"; "Free cancellation"; "Dates"; "Guests"; "Price details"; "Total"; "Price breakdown"; "Your booking is confirmed"; "View itinerary"; "Back to home" |
| Footer | Footer | same footer as Home |

### Data and actions

- Listing card → `/listing` (demo data, no backend).
- "Reserve" → `/confirmation`.
- "Back to home" → `/`.
- "View itinerary" → a real Button with no destination page (chosen in chat).
- Search bar → visual only, it does not filter the grid (chosen in chat).
- Category row and "Stay in Tokyo" pills → static labels (chosen in chat).
- Opening `/confirmation` directly shows the demo booking (chosen in chat).
- Footer links and the "Inspiration for future getaways" tabs are text only; they do not navigate (chosen in chat).