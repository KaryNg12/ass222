---
kind: component
component: Icon
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=420-8330&m=dev
scope_nodes: [420:8311, 420:8309, 420:8310, 420:8308, 420:8307, 420:8306]
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

부품 이름: `component: Icon` — the Figma frame is literally "Button Icon" (`420:8330`), and the kit already has that part (`src/components/Icon`). Q-01 confirmed the glyphs join the existing part instead of a second icon part. `scope_nodes` limits this plan to the six glyph variants; the earlier starter glyphs `add` / `close` / `search` stay as they are (Q-03).

범위: six glyph types, all 24×24, one static appearance each: Profile (`420:8311`), Menu (`420:8309`), Search (`420:8310`), Redirect (`420:8308`), Previous (`420:8307`), Next (`420:8306`). Search is read but not adopted as a new glyph (Q-03).

출처: `source_kind: figma`, node `420:8330`, read by the kit on 2026-12-10; all six variants read in detail (`node_modules/.cache/ds-figma/facts-…-420-8330.md` and its per-variant `…-420-83xx.tsx` files). No Figma call was made from this session to read the design; the Next glyph source was fetched once from the kit's cached asset server.

## 1. 요청과 적용 규칙

- 요청한 작업: the student sent the part link (`node-id=420-8330`) with "Implement this design from Figma."
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 (R01~R09) / `docs/ai-design-system-spec.md` 버전 1.1 (특히 C03~C12, P04~P07, P11).
- Figma 파일·노드·조회 시점: file `kary-hw` (`ij8RmKRqczK5m62XTs9Sel`), node `420:8330`, read 2026-12-10.
- 대상 코드·토큰 기준: `src/components/Icon/*` (catalog codeHash `b1dea3d…`, cssHash `9061847…`), `src/tokens/tokens.css` after the approved colour plan revision 2 (21 semantic roles, `--spacing: 4px`).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma frame "Button Icon" holds six single-colour glyphs at 24×24; the kit role is "A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link." | These are glyphs, not buttons: the same role as the kit's Icon. They take the name of what they draw, not the name of the button they will sit in. | confirmed (Q-01) |
| 누를 수 있는 영역 | Every variant is one 24×24 transparent frame with no fill, border or hit layer. | No hit area of its own. The parent (IconButton, Link, Button) owns the target. | confirmed (Q-01) |
| 클릭/선택/열림 동작 | No interaction state is drawn in the frame. On the student's screens these glyphs appear inside the profile button, the red search submit and the Booking back control. | Icon stays display-only. No `onClick`, no selected state, no open state. | confirmed (Q-01) |
| 키보드·포커스 범위 | The frame draws no focus ring; the ring lives on the parent button (`IconButton` focus variants). | `focusable="false"`, no `tabIndex`. The parent draws the ring; Icon never draws one. | confirmed (Q-01) |
| disabled 동작 | No disabled variant exists in this frame. | No `disabled` prop. The parent button's `disabled` and its colour rule own that appearance. | confirmed (Q-01) |
| 배경·캔버스 | Every variant is a 24×24 frame with no background layer. The screens show them on white, on `#F7F7F7` and on the red button. | The glyph is transparent; only the strokes paint. Nothing is drawn behind it. | confirmed (Q-01) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Icon` — public import `import { Icon } from "@/components/Icon"`, exports `Icon`, `IconProps`, `IconName`, `IconSize`, `IconTone` via `index.ts`.
- 기존 사용처: `src/components/Icon/Icon.stories.tsx` (sizes, tones, meaningful mode, IconButton composition). `Search.tsx`, `Modal.tsx` and `IconButton.stories.tsx` keep their own inline SVG copies — this plan does not rewire them.
- 변경할 파일: `src/components/Icon/Icon.tsx` (glyph registry gains five names; each glyph carries its own `viewBox`), `Icon.css` (one new size step), `Icon.stories.tsx` (the new names and the new size).
- 바뀌지 않는 것: `IconProps`, the runtime guards (unknown name throws; decorative + label throws; meaningful mode without label throws), `IconTone`, the class names `ds-icon` / `ds-icon--sm|md|lg|xl` / `ds-icon--inherit|default|secondary`.
- 승인된 변경에서 영향받는 기존 사용처: the part's code hash changes, so `Icon` becomes a changed part. Until the student runs `pnpm ds:review Icon`, pages may not use it; the page plan for Home / Detail / Booking needs this part (profile, previous, search), so that review is on the critical path.

## 4. Nested parts

The six in-scope variants contain only frames and vectors — no Figma instance. Confirmed from the per-variant code of `420:8311`, `420:8309`, `420:8310`, `420:8308`, `420:8307`, `420:8306`. There is no nested-part row.

- 남는 예외: the "Search" variant's 20×20 `Container` frame and the `Redirect` / `Previous` / `Next` `Vector` layers are drawing containers of the same glyph, not separate parts. They are not turned into parts or props.

## 5. Figma 상태·크기 전체 목록

All six glyphs are 24×24 with a 1.5 stroke, `fill: none`, no rotation, no motion, and no hover / pressed / focus / disabled appearance. The base drawing box inside the 24 box differs per glyph and is listed in §6.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 420:8311 · Profile | facts + variant code | static | 24×24 transparent box | circle + person: art 20×20 at 2,2, stroke 1.5 `#000000` | this glyph only | `name="profile"`, size `xl` | confirmed (Q-01, Q-02) |
| 420:8309 · Menu | facts + variant code | static | 24×24 transparent box | three full-width lines: art 20×12.93 at 2,5.54, stroke 1.5 `#000000` | this glyph only | `name="menu"` | confirmed (Q-01, Q-02) |
| 420:8310 · Search | facts + variant code | static | 24×24 transparent box | magnifier: art 20×20 at 2,2, stroke 1.5 `#000000` | read, not adopted: the kit's `search` glyph covers it (Q-03) | `name="search"` (existing 16-grid glyph) | confirmed (Q-03) |
| 420:8308 · Redirect | facts + variant code | static | 24×24 transparent box | arrow right: art 20×18 at 2,3, stroke 1.5 `#000000` | this glyph only | `name="redirect"` | confirmed (Q-01, Q-02) |
| 420:8307 · Previous | facts + variant code | static | 24×24 transparent box | chevron left: art 10×20 at 6.5,2, stroke 1.5 `#222222` | this glyph only | `name="previous"` | confirmed (Q-01, Q-02) |
| 420:8306 · Next | facts + variant code + fetched SVG | static | 24×24 transparent box | chevron right: art 11×20 at 6,2, stroke 1.5 `#222222` | this glyph only | `name="next"` | confirmed (Q-01, Q-02) |

- Focus 링 범위: none. Icon draws no ring; the parent button's `:focus-visible` rule draws it (see `docs/plans/components/IconButton.md` §5).
- 없는 상태 판단: this frame has no hover, pressed, focus or disabled variant, so Icon gets none of them. Only the six glyph types exist.

## 6. 원본 아이콘·asset

The paths below are Figma's originals, copied unchanged (stroke and fill kept as drawn). Each glyph keeps its own `viewBox`; the existing three keep `0 0 16 16` and the new five use `0 0 24 24`, so no glyph is rescaled or redrawn.

| asset / Figma 노드 | 원본 벡터 경로 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| profile / 420:8311 | `M20.75 10.75C20.75 16.2728 16.2728 20.75 10.75 20.75C5.22715 20.75 0.75 16.2728 0.75 10.75C0.75 5.22715 5.22715 0.75 10.75 0.75C16.2728 0.75 20.75 5.22715 20.75 10.75Z` and `M18.595 17.965C17.41 15.8575 15.4 14.29 13 13.6675V13.1275C14.3425 12.3475 15.25 10.9075 15.25 9.25C15.25 6.7675 13.2325 4.75 10.75 4.75C8.2675 4.75 6.25 6.7675 6.25 9.25C6.25 10.915 7.1575 12.355 8.5 13.1275V13.6675C6.13 14.2825 4.1275 15.82 2.935 17.8975` | Figma art box 21.5×21.5, placed centred in the 24 box (group translate 1.25,1.25); currentColor / 1.5; no rotation | profile only | other names; hover / pressed / focus / disabled | 원본 확인; 구현·시각 검수 미실행 |
| menu / 420:8309 | `M0 6.46429H20M0 12.1786H20M0 0.75H20` | art 20×12.9286 at 2,5.5357; currentColor / 1.5; no rotation | menu only | other names; the four interaction states | 원본 확인; 구현·시각 검수 미실행 |
| search / 420:8310 | `M12.9163 12.9163L19.1663 19.1663` and `M15.0001 7.91675C15.0001 11.8288 11.8288 15.0001 7.91675 15.0001C4.00475 15.0001 0.833438 11.8288 0.833438 7.91675C0.833438 4.00475 4.00475 0.833438 7.91675 0.833438C11.8288 0.833438 15.0001 4.00475 15.0001 7.91675Z` | art 20×20 at 2,2; `#000000` / 1.5 | — | not adopted (Q-03) | 읽음, 채택하지 않음 |
| redirect / 420:8308 | `M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21` | art 20×18 at 2,3; currentColor / 1.5; no rotation | redirect only | other names; the four interaction states | 원본 확인; 구현·시각 검수 미실행 |
| previous / 420:8307 | `M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2` | art 10×20 at 6.5,2; currentColor / 1.5; no rotation | previous only | other names; the four interaction states | 원본 확인; 구현·시각 검수 미실행 |
| next / 420:8306 | `M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22` | art 11×20 at 6,2; currentColor / 1.5; no rotation | next only | other names; the four interaction states | 원본 확인; 구현·시각 검수 미실행 |
| add / close / search (starter) | unchanged from revision 2 (`docs/plans/components/Icon.md` revision 2, §6) | viewBox `0 0 16 16`, currentColor / 1.5–1.6, no rotation | their existing combinations | not redrawn by this revision | 원본 유지 |

- 원본 정책: the five new glyphs are Figma's own vectors at their own coordinates. The only edit is `stroke="black"` / `stroke="#222222"` → `stroke="currentColor"` (§7); no path is simplified, scaled or re-centred by hand, and no glyph is borrowed from an icon library.
- The Figma stroke value is drawn at 24px, so the rendered stroke stays 1.5px only when the glyph is shown at `xl` (24px). At `md` (16px) it renders thinner — declared, not silently corrected.

## 7. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | 원본 값 | primitive | semantic/layout 역할 | 현재 해석 값 | 값·역할 일치 여부 | 결정 반영·후속 확인 |
|---|---|---|---|---|---|---|
| glyph 선 (Profile, Menu, Search, Redirect) | `#000000`, alpha 1 | `--color-black` | 그리기 색은 부모 색을 따른다 (`currentColor`) | 부모에 따라 결정 | Figma의 `black` 변수와 `--color-black` 값 일치 | Q-04: currentColor 채택 |
| glyph 선 (Previous, Next) | `#222222`, alpha 1 | `--color-shade-02` | 위와 같음, `currentColor` | 부모에 따라 결정 | `--color-text` = `--color-shade-02` 값 일치 | Q-04: currentColor 채택 |
| size `xl` | Figma 24×24 | 해당 없음 | `calc(var(--spacing) * 6)` | 24px | `--spacing: 4px` × 6 | confirmed (Q-02) |
| size `sm` / `md` / `lg` | 변경 없음 | 해당 없음 | `calc(var(--spacing) * 3 / 4 / 5)` | 12 / 16 / 20px | 기존 토큰 식 유지 | 변경 없음 |
| tone `default` / `secondary` | 변경 없음 | 해당 없음 | `--color-text` / `--color-text-secondary` | `#222222` / `--color-neutral-07` | 기존 semantic 역할 | 변경 없음 |

- Figma draws four glyphs in `#000000` and two in `#222222`. Both map to the same role — the colour the glyph is shown in — so the part strokes `currentColor` and the parent decides: white inside the red IconButton, `--color-text` on a white page. No new colour token is created and no pure-black tone is added (Q-04).
- 배경·테두리·그림자 없음. 실제 부모 배경은 page plan이 정한다.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| name | §4·§6의 확인된 여섯 변형 + 기존 세 자산 | 필수; `add` `close` `search` `profile` `menu` `redirect` `previous` `next` | 승인 자산만 렌더. 미등록 이름은 기존처럼 런타임 오류로 차단하고 대체 glyph를 그리지 않는다 | 조작 동작 없음 | confirmed (Q-01) |
| size | §5의 24×24 | `md` 기본; `sm` `md` `lg` `xl` | 토큰 치수만 적용. IconButton 안에서는 부모 슬롯이 크기를 소유한다 | 상태 아님 | confirmed (Q-02) |
| tone | §7 | `inherit` 기본; `inherit` `default` `secondary` | root의 `currentColor` 원천 선택 | 부모 상태 색은 부모 계약 | 변경 없음 |
| decorative / label | 기존 접근성 계약 | `decorative` 기본 true | 장식은 `aria-hidden`, 의미 모드는 `role="img"` + 필수 label | `focusable="false"`, `tabIndex` 없음 | 변경 없음 |
| ref | 기존 계약 | `SVGSVGElement` | root SVG 참조 | 포커스 대상 아님 | 변경 없음 |
| viewBox | §6 | glyph마다 다르다: 기존 3개 `0 0 16 16`, 신규 5개 `0 0 24 24` | 이름별로 자기 box를 쓴다 | 해당 없음 | confirmed (Q-01) |
| children / 이벤트 / href | 기존 계약 | 제공하지 않음 | 임의 그림·동작을 주입하지 않는다 | 클릭은 부모에 연결 | 변경 없음 |

- 조립 정책: inside `IconButton` the glyph is decorative (`<Icon name="profile" />`) and the button's `label` carries the name; the button slot also sizes the child (19px at `lg`, 12px at `sm`), so `size` there is not the visible size. Standalone meaningful use is `<Icon name="previous" decorative={false} label="Previous" />`.
- 카탈로그: after the build the part's hashes change → `pnpm ds:docs`, `pnpm ds:catalog Icon` and the student's `pnpm ds:review Icon` are required before any page uses it.

## 9. Q&A와 사용자 결정

| 질문 ID | 당시 미확정 항목 | 결정 반영 및 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 이 glyph 세트를 기존 Icon에 넣을지 새 부품으로 만들지 | 기존 Icon에 5개(profile·menu·redirect·previous·next) 추가. 클릭·이름은 부모 IconButton/Link가 소유하고 Icon은 표시만 한다 | "Add them to the existing Icon part (Recommended)" (2026-12-10, 채팅) | resolved |
| Q-02 | 24×24 원본 크기를 어떤 size로 표현할지 | `xl` = `calc(var(--spacing) * 6)` (24px) 추가. 기존 sm/md/lg 값은 그대로 | "Add a 24px size, xl (Recommended)" (2026-12-10, 채팅) | resolved |
| Q-03 | 프레임의 Search magnifier를 채택할지 | 채택하지 않고 기존 16-grid `search`를 유지. 새 glyph는 5개 | "Keep the kit's search glyph (Recommended)" (2026-12-10, 채팅) | resolved |
| Q-04 | #000000 / #222222 선 색을 어떻게 토큰화할지 | 새 색 토큰 없이 `currentColor`로 그린다. 부모가 승인된 semantic 색을 정한다 | AI 해석 — 사용자가 색 값을 지정하지 않았고 두 값 모두 Figma 변수/토큰과 일치한다 (§7) | resolved |

미해결 질문 0개.

## 10. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 여섯 glyph의 기하 | §6의 path·translate·stroke 1.5가 원본과 같다 | 렌더된 SVG의 `d`·`transform`·`viewBox`를 facts 원본 문자열과 대조 | 미실행 |
| 크기 | `xl` 24px, sm/md/lg 12/16/20px | 각 size story의 computed width/height | 미실행 |
| 배경 투명 | glyph 뒤에 아무것도 그리지 않는다 | computed background-color / box-shadow 비어 있음 | 미실행 |
| 색 | `inherit`은 부모 색, `default`는 `#222222`, IconButton 안에서는 흰색 | computed color를 부모별로 확인 | 미실행 |
| 접근성 | 장식은 `aria-hidden`, 의미 모드는 `role="img"` + label, `focusable="false"` | story play에서 role/aria 속성 확인 | 미실행 |
| 잘못된 입력 | 미등록 이름·장식 모드의 label·의미 모드의 빈 label이 오류 | 기존 가드 유지 확인 | 미실행 |
| 기존 조합 | add/close/search와 IconButton 조립이 그대로 동작 | 기존 Icon stories 통과, IconButton story의 클릭·Tab 유지 | 미실행 |

- 필수 명령: `pnpm ai:check Icon`, `pnpm ai:verify Icon`, `pnpm typecheck`, `pnpm ds:guard`, `pnpm ds:docs`, `pnpm ds:catalog Icon`.
- 학생 검수: 구현 후 `pnpm ds:review Icon` (터미널에서 학생이 직접). 그 전에는 이 부품을 페이지에서 쓸 수 없다.

## 11. 사용자 검토

- revision 3 작성 근거: Q-01·Q-02·Q-03 사용자 답변(2026-12-10 채팅), Q-04는 §7의 해석. 미해결 질문 0개, facts_complete true.
- 현재 상태: `review-required`. 이 revision은 아직 승인되지 않았고, 승인 전에는 `src/components/Icon/*`를 수정하지 않는다.
- 승인 후 순서: 구현 → `pnpm ai:check Icon` → `pnpm typecheck` / `pnpm ds:guard` → 스토리 확인 → 학생의 `pnpm ds:review Icon` → 페이지 계획에서 사용.