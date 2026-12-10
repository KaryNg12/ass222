---
kind: page
site: Airbnb
revision: 2
status: review-required
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png (389:2752), Detail.png (812:393), Booking.png (812:1056); my-assets/images (typeall, typehomes, typeexperiences, typeservices, typehotels)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Save this as `docs/plans/pages/<Site>.md`. Keep sourced facts, AI interpretations and student decisions separate. Before approval, edit only this plan. Only the student approves: ask questions with `ask_user_question`, summarize the plan in the chat, then ask "Approve revision N" / "Change something"; after the student chooses it (or types "Approve revision N"), the AI sets only `status: approved`. Never ask the student to open or edit this file. Apply common rules R01–R09 and spec rules P01–P12.

부품 매핑 요약: three pages at `/`, `/listing`, `/confirmation`, built from the approved parts `Text`, `Card`, `Search`, `ServiceTab`, `Badge`, `Link`, `Tag`. `Icon`, `IconButton` and `Footer` are left out of revision 1 because their page use is blocked (see Q-03 and Q-04).

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Screens `389:2752` (Home 1440×3367), `812:393` (Detail 1440×3601), `812:1056` (Booking 1440×2234), saved 2026-12-10; text too small to transcribe from the saved pictures | Section order and field set follow the screens; every listing, price, date and paragraph is demo wording written by the AI | "demo 文案，我写你批准" (2026-12-10, chat): the student chose AI demo copy over pasting the Figma text |
| Parts, public props, eligible scope and versions | `pnpm ds:catalog` on 2026-12-10: Text, Card, Search, Badge, Link, Tag starter/full API; ServiceTab `approved_scope` (type=button, default/focus) | Cards are Card + Text; the category row is ServiceTab; the chips are Tag; Reserve and Back to home are Link (buttons never navigate) | Parts chosen in chat; the search bar is visual only (2026-12-10) |
| Routes, events, and real/demo outcomes | Routes from the brief: `/`, `/listing`, `/confirmation` | Listing cards and Reserve link to `/listing` and `/confirmation`; the search field does not filter | "Listing card → /listing", "Reserve → /confirmation", "Back to home → /" (2026-12-10) |
| Layout tokens, viewports and responsive behavior | Figma frames are 1440 wide; no breakpoint is defined in the source | Desktop layout with a 4-column grid for the cards; lengths only from `--spacing` | No breakpoints invented; desktop only (2026-12-10) |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Page copy source | demo copy written by the AI, approved by the student | ANSWERED |
| Q-02 | Category row: four tabs (screen) or five (the student exported a Hotels picture too) | five tabs: All, Homes, Experiences, Services, Hotels | ANSWERED |
| Q-03 | `Icon` / `IconButton`: part is `stale` (changed, review not saved), so pages may not use it. Consequence: no round profile button, no magnifier inside the search button, no back-arrow glyph | revision 1 ships without them; revision 2 adds them once `pnpm ds:review Icon` is saved | ANSWERED |
| Q-04 | `Footer`: part is `unverified` (review not saved), so pages may not use it | revision 1 ships without the footer; revision 2 adds it once `pnpm ds:review Footer` is saved | ANSWERED |
| Q-05 | Listing photos | no listing photo exists in `my-assets/images` (only the five 48×48 category pictures), so the cards are text-only | ANSWERED |

```page-spec
{
  "title": "Airbnb Stay Booking Experience",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    },
    "ServiceTab": {
      "codeHash": "2259452445212623b42733474276ac19c5a569faa3f162d39c740e04c2c52a13",
      "cssHash": "abb43411af3d4f02b0a86bd6f1b6db8dc3ba6bbee62c8c1a9a3ff3d0f6f2b1d6",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "6fe1ee7d7489b3ff74eb394b8dfd7467daac538b8c84d694739dc807818fce16"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "Figma 389:2752 (Home, 1440x3367), saved as my-website/figma/Home.png on 2026-12-10; section order and field set follow that screen, wording is demo copy approved in chat (Q-01).",
      "responsive": "Desktop, 1440 from the Figma frame; no breakpoint is defined in the source, so none is added. The card grids stay at four columns.",
      "sections": [
        {
          "id": "topbar",
          "tag": "div",
          "items": [
            {
              "id": "brand",
              "component": "Text",
              "props": { "as": "span", "variant": "title" },
              "children": ["airbnb"],
              "states": ["default"]
            },
            {
              "id": "become-host",
              "component": "Text",
              "props": { "as": "span", "variant": "body-sm", "tone": "secondary" },
              "children": ["Become a Host"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": { "as": "h1", "variant": "title" },
              "children": ["Start Your Trip with Airbnb"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "categories",
          "tag": "div",
          "items": [
            {
              "id": "tab-all",
              "component": "ServiceTab",
              "props": { "type": "button", "label": "All" },
              "bindings": { "icon": { "name": "tabAllIcon", "purpose": "the All picture from my-assets/images" } },
              "states": ["default"]
            },
            {
              "id": "tab-homes",
              "component": "ServiceTab",
              "props": { "type": "button", "label": "Homes" },
              "bindings": { "icon": { "name": "tabHomesIcon", "purpose": "the Homes picture from my-assets/images" } },
              "states": ["default"]
            },
            {
              "id": "tab-experiences",
              "component": "ServiceTab",
              "props": { "type": "button", "label": "Experiences" },
              "bindings": { "icon": { "name": "tabExperiencesIcon", "purpose": "the Experiences picture from my-assets/images" } },
              "states": ["default"]
            },
            {
              "id": "tab-services",
              "component": "ServiceTab",
              "props": { "type": "button", "label": "Services" },
              "bindings": { "icon": { "name": "tabServicesIcon", "purpose": "the Services picture from my-assets/images" } },
              "states": ["default"]
            },
            {
              "id": "tab-hotels",
              "component": "ServiceTab",
              "props": { "type": "button", "label": "Hotels" },
              "bindings": { "icon": { "name": "tabHotelsIcon", "purpose": "the Hotels picture from my-assets/images" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "search",
          "tag": "div",
          "items": [
            {
              "id": "search-stays",
              "component": "Search",
              "props": { "label": "Search stays", "placeholder": "Where · Check in · Check out · Who", "name": "stay-search" },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservations-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Your reservation"],
              "states": ["default"]
            },
            {
              "id": "reservation-1",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "res-1-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "res-1-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Asakusa Garden Ryokan"], "states": ["default"] },
                { "id": "res-1-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["20 – 25 Dec 2026"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "reservation-2",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "res-2-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "res-2-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Shibuya Loft"], "states": ["default"] },
                { "id": "res-2-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["3 – 8 Jan 2027"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "reservation-3",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "res-3-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "res-3-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Kanda City Stay"], "states": ["default"] },
                { "id": "res-3-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["14 – 16 Feb 2027"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "reservation-4",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "res-4-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "res-4-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Ueno Garden House"], "states": ["default"] },
                { "id": "res-4-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["2 – 6 Mar 2027"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stays",
          "items": [
            {
              "id": "stays-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Stay in Tokyo"],
              "states": ["default"]
            },
            {
              "id": "chip-popular",
              "component": "Tag",
              "props": { "tone": "neutral", "size": "sm" },
              "children": ["Popular"],
              "states": ["default"]
            },
            {
              "id": "chip-kyoto",
              "component": "Tag",
              "props": { "tone": "neutral", "size": "sm" },
              "children": ["Kyoto"],
              "states": ["default"]
            },
            {
              "id": "chip-suggested",
              "component": "Tag",
              "props": { "tone": "neutral", "size": "sm" },
              "children": ["Suggested for you"],
              "states": ["default"]
            },
            {
              "id": "chip-apartment",
              "component": "Tag",
              "props": { "tone": "neutral", "size": "sm" },
              "children": ["Apartment"],
              "states": ["default"]
            },
            {
              "id": "stay-1",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-1-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Selfmade"], "states": ["default"] },
                { "id": "stay-1-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Shinjuku, Tokyo"], "states": ["default"] },
                { "id": "stay-1-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.86 · 20 – 25 Dec"], "states": ["default"] },
                { "id": "stay-1-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥11,500 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-2",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-2-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Stone mirror house"], "states": ["default"] },
                { "id": "stay-2-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Asakusa, Tokyo"], "states": ["default"] },
                { "id": "stay-2-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.92 · 20 – 25 Dec"], "states": ["default"] },
                { "id": "stay-2-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥8,200 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-3",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-3-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Lounge house"], "states": ["default"] },
                { "id": "stay-3-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Ikebukuro, Tokyo"], "states": ["default"] },
                { "id": "stay-3-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.75 · 5 – 10 Jan"], "states": ["default"] },
                { "id": "stay-3-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥12,500 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-4",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-4-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Cherry blossom house"], "states": ["default"] },
                { "id": "stay-4-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Shibuya, Tokyo"], "states": ["default"] },
                { "id": "stay-4-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.88 · 20 – 25 Dec"], "states": ["default"] },
                { "id": "stay-4-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥9,800 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-5",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-5-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Table view"], "states": ["default"] },
                { "id": "stay-5-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Akihabara, Tokyo"], "states": ["default"] },
                { "id": "stay-5-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.69 · 1 – 6 Feb"], "states": ["default"] },
                { "id": "stay-5-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥9,200 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-6",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-6-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Ameyoko house"], "states": ["default"] },
                { "id": "stay-6-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Ueno, Tokyo"], "states": ["default"] },
                { "id": "stay-6-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.95 · 28 Dec – 2 Jan"], "states": ["default"] },
                { "id": "stay-6-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥11,200 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-7",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-7-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["City night"], "states": ["default"] },
                { "id": "stay-7-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Kanda, Tokyo"], "states": ["default"] },
                { "id": "stay-7-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.81 · 20 – 25 Dec"], "states": ["default"] },
                { "id": "stay-7-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥13,800 night"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-8",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "stay-8-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Sangenjaya stay"], "states": ["default"] },
                { "id": "stay-8-place", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Sangenjaya, Tokyo"], "states": ["default"] },
                { "id": "stay-8-meta", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["★ 4.73 · 12 – 17 Jan"], "states": ["default"] },
                { "id": "stay-8-price", "component": "Link", "props": { "href": "/listing", "variant": "default", "size": "sm" }, "children": ["¥14,800 night"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flex-direction": "column", "gap": "calc(var(--spacing) * 8)", "padding": "calc(var(--spacing) * 8)" },
        "topbar": { "display": "flex", "justify-content": "space-between", "align-items": "center" },
        "categories": { "display": "flex", "gap": "calc(var(--spacing) * 5)", "align-items": "center" },
        "reservations": { "display": "grid", "grid-template-columns": "repeat(4, 1fr)", "gap": "calc(var(--spacing) * 4)" },
        "stays": { "display": "grid", "grid-template-columns": "repeat(4, 1fr)", "gap": "calc(var(--spacing) * 6)" }
      },
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "Figma 812:393 (Detail, 1440x3601), saved as my-website/figma/Detail.png on 2026-12-10; field set follows that screen, wording is demo copy approved in chat (Q-01).",
      "responsive": "Desktop, 1440 from the Figma frame; no breakpoint defined in the source, so none is added.",
      "sections": [
        {
          "id": "gallery",
          "tag": "div",
          "items": [
            {
              "id": "gallery-label",
              "component": "Text",
              "props": { "as": "span", "variant": "body-sm", "tone": "secondary" },
              "children": ["Show all photos"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": { "as": "h1", "variant": "title" },
              "children": ["Asakusa Garden Ryokan"],
              "states": ["default"]
            },
            {
              "id": "listing-summary",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Entire villa in Taito City, Tokyo, Japan"],
              "states": ["default"]
            },
            {
              "id": "listing-facts",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "children": ["4 guests · 1 bedroom · 1 bed · 1 bath"],
              "states": ["default"]
            },
            {
              "id": "listing-badge",
              "component": "Badge",
              "props": { "tone": "success" },
              "children": ["Guest favourite"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "overview",
          "items": [
            {
              "id": "overview-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Overview"],
              "states": ["default"]
            },
            {
              "id": "overview-top",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Top 5% of homes"],
              "states": ["default"]
            },
            {
              "id": "overview-hospitality",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Exceptional hospitality"],
              "states": ["default"]
            },
            {
              "id": "overview-design",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Thoughtfully designed"],
              "states": ["default"]
            },
            {
              "id": "overview-host",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Hosted by Joy"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "about",
          "items": [
            {
              "id": "about-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["About this place"],
              "states": ["default"]
            },
            {
              "id": "about-1",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["A quiet room in Asakusa with a garden view, a low table and a wide window. The tatami room sleeps four and the kitchen has everything for a short stay."],
              "states": ["default"]
            },
            {
              "id": "about-2",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Asakusa Station is a seven minute walk. Senso-ji, the river and the market street are all within fifteen minutes on foot."],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "amenities",
          "items": [
            {
              "id": "amenities-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["What this place offers"],
              "states": ["default"]
            },
            {
              "id": "amenity-wifi",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Fast wifi"],
              "states": ["default"]
            },
            {
              "id": "amenity-kitchen",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Kitchen"],
              "states": ["default"]
            },
            {
              "id": "amenity-air",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Air conditioning"],
              "states": ["default"]
            },
            {
              "id": "amenity-washer",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Washing machine"],
              "states": ["default"]
            },
            {
              "id": "amenities-more",
              "component": "Text",
              "props": { "as": "span", "variant": "body-sm", "tone": "secondary" },
              "children": ["Show all 17 amenities"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "sleeping",
          "items": [
            {
              "id": "sleeping-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Where you'll sleep"],
              "states": ["default"]
            },
            {
              "id": "bedroom-1",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "bedroom-1-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Bedroom 1"], "states": ["default"] },
                { "id": "bedroom-1-bed", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["1 double bed"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "bedroom-2",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "bedroom-2-name", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Bedroom 2"], "states": ["default"] },
                { "id": "bedroom-2-bed", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["1 double bed"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "booking",
          "items": [
            {
              "id": "booking-card",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "booking-price", "component": "Text", "props": { "as": "span", "variant": "title" }, "children": ["¥12,500 night"], "states": ["default"] },
                { "id": "booking-in", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Check-in 20 Dec 2026"], "states": ["default"] },
                { "id": "booking-out", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Check-out 25 Dec 2026"], "states": ["default"] },
                { "id": "booking-guests", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["1 adult"], "states": ["default"] },
                { "id": "booking-reserve", "component": "Link", "props": { "href": "/confirmation", "variant": "default" }, "children": ["Reserve"], "states": ["default"] },
                { "id": "booking-detail", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["¥12,500 × 5 nights · cleaning fee ¥4,000 · service fee ¥500"], "states": ["default"] },
                { "id": "booking-total", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Total before taxes ¥67,000"], "states": ["default"] },
                { "id": "booking-report", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Report this listing"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flex-direction": "column", "gap": "calc(var(--spacing) * 8)", "padding": "calc(var(--spacing) * 8)" },
        "sleeping": { "display": "grid", "grid-template-columns": "repeat(2, 1fr)", "gap": "calc(var(--spacing) * 4)" }
      },
      "media": []
    },
    {
      "name": "Confirmation",
      "path": "/confirmation",
      "title": "Booking Confirmation",
      "evidence": "Figma 812:1056 (Booking, 1440x2234), saved as my-website/figma/Booking.png on 2026-12-10; field set and confirmation code follow that screen, wording is demo copy approved in chat (Q-01).",
      "responsive": "Desktop, 1440 from the Figma frame; no breakpoint defined in the source, so none is added.",
      "sections": [
        {
          "id": "heading",
          "items": [
            {
              "id": "confirmation-title",
              "component": "Text",
              "props": { "as": "h1", "variant": "title" },
              "children": ["Your booking is confirmed!"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "code",
          "tag": "div",
          "items": [
            {
              "id": "code-card",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "code-line", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Confirmation code: XMPQKAP2SG"], "states": ["default"] },
                { "id": "code-stay", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Your stay"], "states": ["default"] },
                { "id": "code-in", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Check-in Sun, 20 Dec 2026, from 3:00 PM"], "states": ["default"] },
                { "id": "code-out", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Check-out Fri, 25 Dec 2026, by 11:00 AM"], "states": ["default"] },
                { "id": "code-address-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Address"], "states": ["default"] },
                { "id": "code-address", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["2-3-4 Asakusa, Taito City, Tokyo, Japan"], "states": ["default"] },
                { "id": "code-message-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Message from host"], "states": ["default"] },
                { "id": "code-message", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Hi, I'm Joy. We look forward to welcoming you to Asakusa Garden Ryokan."], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "summary",
          "tag": "div",
          "items": [
            {
              "id": "summary-card",
              "component": "Card",
              "props": {},
              "children": [
                { "id": "summary-name", "component": "Text", "props": { "as": "span", "variant": "title" }, "children": ["Asakusa Garden Ryokan"], "states": ["default"] },
                { "id": "summary-cancel", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Free cancellation before 13 December"], "states": ["default"] },
                { "id": "summary-dates-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Dates"], "states": ["default"] },
                { "id": "summary-dates", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["20 – 25 Dec 2026"], "states": ["default"] },
                { "id": "summary-guests-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Guests"], "states": ["default"] },
                { "id": "summary-guests", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["1 adult"], "states": ["default"] },
                { "id": "summary-price-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Price details"], "states": ["default"] },
                { "id": "summary-price", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["¥12,500 × 5 nights"], "states": ["default"] },
                { "id": "summary-total", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Total JPY ¥60,000"], "states": ["default"] },
                { "id": "summary-state", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["Your booking is confirmed!"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "actions",
          "tag": "div",
          "items": [
            {
              "id": "back-home",
              "component": "Link",
              "props": { "href": "/", "variant": "default" },
              "children": ["Back to home"],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flex-direction": "column", "gap": "calc(var(--spacing) * 8)", "padding": "calc(var(--spacing) * 8)" },
        "code": { "display": "grid", "grid-template-columns": "1fr", "gap": "calc(var(--spacing) * 4)" }
      },
      "media": []
    }
  ]
}
```

After approval: run `pnpm ds:page docs/plans/pages/Airbnb.md`, connect only the generated slots, run `pnpm ai:check-page <Name>` for every page, then run `pnpm typecheck`, `pnpm ds:guard` and `pnpm web:build`. Existing files are never overwritten. A later plan revision requires deliberate reconciliation and an updated plan hash on the first line of each page.

Record direct entry, refresh, links, back/forward, real inputs/events and success/failure outcomes for every route, plus viewport/responsive and source comparisons. A static pass is `READY_FOR_REVIEW`; it is not the student's final screen and behavior review.