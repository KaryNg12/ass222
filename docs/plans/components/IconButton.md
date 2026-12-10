---
kind: component
component: IconButton
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=389-7765&m=dev
scope_nodes: [393:9506, 393:9504, 393:9505, 393:9502, 393:9503, 414:1896, 414:1903, 414:1910, 414:1924, 414:1917, 402:69, 402:73, 402:77, 402:81, 402:87]
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

부품 이름: `component: IconButton` — the Figma layer is literally "Icon button" and the kit already has that part (`src/components/IconButton`). Q-01 asks whether this updates that shared part or becomes a new one. `scope_nodes` limits this plan to the 15 Icon button variants of frame `389:7765`; the frame's category items (418:*) and small icon set (420:*) are a different part and are not in this plan.

범위: all 15 Icon button variants (Size L, Size S · Type Primary, Type Secondary · Default, Hover, Pressed, Focus, Disabled).

출처: `source_kind: figma`, node `389:7765` (`https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=389-7765`), read by the kit on 2026-12-10 (`pnpm web:figma`, then `pnpm ds:figma`, 13 variables, 0 Figma calls from the cached read). Per-variant code and colour facts are in `node_modules/.cache/ds-figma/facts-…-389-7765*.md`; the icon geometry is the original SVG assets listed in §7.

## 1. 요청과 적용 규칙

- 요청한 작업: the student sent the Selfmake frame link, chose the "Icon button" group ("Which part: Icon button (Recommended)") and said "build the button and update storybook".
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 (R01~R09) / `docs/ai/design-system-spec.md`… version 1.1 (`docs/ai-design-system-spec.md` 버전 1.1).
- Figma 파일·노드·조회 시점·캐시 여부: file `kary-hw` (`ij8RmKRqczK5m62XTs9Sel`), node `389:7765`, 2026-12-10, cached read (0 Figma calls); two fresh colour imports on the same day returned the same 13 variables.
- 대상 코드·토큰 기준 버전: `src/components/IconButton/*` (catalog codeHash `74a1860…`, cssHash `a27e8a6…`), `src/tokens/tokens.css` after the approved colour plan revision 2 (21 semantic roles; `--color-primary` → `--color-palette-primary`).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma layer "Icon button"; kit catalog role "A button that shows only an icon. It is square, and `label` is its accessible name." | A round icon-only button that runs one action. | confirmed (Q-01) |
| 누를 수 있는 영역 | Every variant is a single 40×40 (L) or 28×28 (S) rounded box; no inner hit area is drawn. | The whole circle is the button. | confirmed (Q-01) |
| 클릭/선택/열림 동작 | No behaviour is drawn in Figma. The kit part is a native `<button>` that passes `onClick` and every native attribute through. | Keep the native button; no selection or open state. | confirmed (Q-01) |
| 키보드·포커스 범위 | Focus variants draw a 2px `#222222` ring around a white disc: L 44×44 around a 36×36 fill (`393:9502`, `414:1924`), S 36×36 around the 28×28 fill (`402:81`). | Native Tab focus, ring drawn on `:focus-visible` only (mouse clicks do not show it). | confirmed (Q-01) |
| disabled 동작 | Disabled variants exist for both sizes and both types; icon stroke `#C1C1C1`, fill `#F2F2F2` (`393:9503`, `414:1917`, `402:87`); S disabled is drawn at 50% opacity. | Native `disabled` attribute: no click, no focus, `cursor: not-allowed`. Icon colour follows the approved colour plan (`text-disabled #D3D3D3`), see §6. | confirmed (Q-01) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `src/components/IconButton` (`IconButton`, `IconButtonProps`, `IconButtonVariant`, `IconButtonSize` via `index.ts`). Consumer found in the repo: `src/components/Icon/Icon.stories.tsx` (one example). No page uses it yet (`docs/plans/pages` is empty).
- 기존 props·stories에서 확인한 지원 범위: `variant: primary | secondary | ghost | danger` (default `primary`), `size: sm | md | lg` (default `md`, 28/32/40px today), `icon`, `label` (required, becomes `aria-label` and `title`), `children`, native button attributes, `type="button"`.
- 기존 원본 수정 또는 새 부품이 필요한 이유: the Figma part is the same role as the kit part, so the kit rule is to update the shared part rather than copy it. Q-01 confirms that this shared change is accepted.
- 변경할 파일: `src/components/IconButton/IconButton.tsx`, `IconButton.css`, `IconButton.stories.tsx`.
- 승인된 변경에서 영향받는 기존 사용처: every `IconButton` render (the Icon story example today, and any page built later). The API also shrinks by the student's answers: `size` becomes `sm | lg` (default `lg`, no 32px `md`) and `variant` becomes `primary | secondary` (no `ghost`, no `danger`). The Primary colour changes from `#FF385C` to `#D33753` because of the approved colour plan; the shape changes from 8px-rounded square to a circle. After the build the student runs `pnpm ds:review IconButton` to accept the changed starter part.

## 4. Nested parts

The 15 in-scope variants contain only frames, vectors and text layers (`Container`, `Group`, `Text`, `Background`, `Focus / outer ring`, `Focus / inner ring`, `Chevron left`). The only Figma instances in frame `389:7765` — `Service Icon` in `418:3123-418:3149` — belong to the category items, which are outside `scope_nodes`. There is no Figma instance inside this plan's scope, so there is no nested-part row.

- Confirmed absence of nested instances and evidence: variant code of `393:9506`, `393:9504`, `393:9505`, `393:9502`, `393:9503`, `414:1896`, `414:1903`, `414:1910`, `414:1924`, `414:1917`, `402:69`, `402:73`, `402:77`, `402:81`, `402:87` (cached facts, 2026-12-10: no `imgServiceIcon` / instance node inside these 15).

## 5. Figma 상태·크기 전체 목록

Size L = 40×40, corner radius 20px (a circle). Size S = 28×28, corner radius 14px (a circle). Hover = `:hover`, Pressed = `:active`, Focus = `:focus-visible`, Disabled = native `disabled`. Figma sends no motion for this part, so the CSS has no transition. The story canvas uses the frame background `#F7F7F7` (`--color-bg`), not white.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 393:9506 · Default, L, Secondary | facts + code | resting | whole circle | fill `#EBEBEB` inner layer over `#DDDDDD` root (root never shows) | 19px glyph drawn inside a 20px slot, stroke `#222222` | `.ds-iconbutton--secondary` default | confirmed (Q-04) |
| 393:9504 · Hover, L, Secondary | facts + code | `:hover` | whole circle | fill `#D3D3D3` (root and inner) | same glyph, stroke `#222222` | `--secondary:hover` | confirmed (Q-01) |
| 393:9505 · Pressed, L, Secondary | facts + code | `:active` | whole circle | fill `#C2C2C2` → approved `surface-muted-hover #D3D3D3` (Q2 of the colour plan) | same glyph, stroke `#222222` | `--secondary:active` | confirmed (Q-01) |
| 393:9502 · Focus, L, Secondary | facts + code | `:focus-visible` | whole button | box grows to 44×44: 2px `#222222` border, 2px white gap, 36×36 `#EBEBEB` fill at 2,2 | 20px glyph, stroke `#222222` | ring via border + outline | confirmed (Q-01) |
| 393:9503 · Disabled, L, Secondary | facts + code | `disabled` | whole circle | fill `#F2F2F2`, icon stroke `#C1C1C1` → approved `text-disabled #D3D3D3` | 19px glyph in the 20px slot, disabled stroke | `:disabled` | confirmed (Q-04) |
| 414:1896 · Default, L, Primary | facts + code | resting | whole circle | fill `#D33753` + `var(--gradient-selfmake-1)` on top | 19px glyph in the 20px slot, stroke `#FFFFFF` | `--primary` default | confirmed (Q-04) |
| 414:1903 · Hover, L, Primary | facts + code | `:hover` | whole circle | fill `#D23755` + `var(--gradient-selfmake-2)` | 19px glyph in the 20px slot, stroke `#FFFFFF` | `--primary:hover` | confirmed (Q-04) |
| 414:1910 · Pressed, L, Primary | facts + code | `:active` | whole circle | fill `#EB4C60` + `var(--gradient-selfmake-3)` | 19px glyph in the 20px slot, stroke `#FFFFFF` | `--primary:active` | confirmed (Q-04) |
| 414:1924 · Focus, L, Primary | facts + code | `:focus-visible` | whole button | 44×44: 2px `#222222` border, 2px white gap, 36×36 `#D33753` fill at 2,2 (no gradient) | 20px glyph, stroke `#FFFFFF` | ring via border + outline | confirmed (Q-01) |
| 414:1917 · Disabled, L, Primary | facts + code | `disabled` | whole circle | fill `#F2F2F2`, icon `#C1C1C1` → approved `text-disabled #D3D3D3` | 19px glyph in the 20px slot, disabled stroke | `:disabled` | confirmed (Q-04) |
| 402:69 · Default, S, Secondary | facts + SVG | resting | 28×28 circle | fill `#F2F2F2` (lighter than L) | 12×12 chevron at 8,8, stroke `#222222`, 1.5 | `--small` default | confirmed (Q-01, Q-02) |
| 402:73 · Hover, S, Secondary | facts + SVG | `:hover` | 30×30 circle (grows 1px each side) | fill `#EBEBEB` | 12×12 chevron at 9,9 | `--small:hover` | confirmed (Q-01, Q-02) |
| 402:77 · Pressed, S, Secondary | facts + SVG | `:active` | 26.6×26.6 circle (scale 0.95, offset 0.7) | fill `#EBEBEB`, stroke 1.425 | chevron scaled to 11.4 | `--small:active` | confirmed (Q-01, Q-02) |
| 402:81 · Focus, S, Secondary | facts + SVG | `:focus-visible` | 36×36 ring around the 28×28 fill | 2px `#222222` outside a 2px white ring, fill `#F2F2F2` | 12×12 chevron | ring via box-shadow | confirmed (Q-01, Q-02) |
| 402:87 · Disabled, S, Secondary | facts + SVG | `disabled` | 28×28 circle at 50% opacity | fill `#F2F2F2`, chevron `#C1C1C1` → approved `text-disabled #D3D3D3` | 12×12 chevron, disabled stroke | `:disabled` + `opacity: .5` | confirmed (Q-01, Q-02) |

- Focus 링이 감싸는 정확한 범위와 근거: L — the ring is the 44px square: 2px `#222222` border outside a 2px white gap that sits outside the 36px fill (measured `414:1924` / `393:9502`). S — the ring is outside the 28px fill: 2px white then 2px `#222222` (measured `402:81`: r18 black, r16 white, r14 fill). The ring never covers the icon.
- Figma에 실제로 없는 상태·조합: Type=Primary does not exist for Size S, and there is no `md` (32px), `ghost` or `danger` variant anywhere in the frame.
- 미조회/실패/잘린 응답과 필요한 추가 조회: the kit's gradient list claims `--gradient-selfmake-1` on the S variants; the S SVG assets contain no gradient (flat `#F2F2F2` / `#EBEBEB` circles). The assets are the source, so S gets flat fills and only L Primary uses the gradients. `.ds` gradient conversion for S is therefore ignored for CSS.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| L Primary default fill | `#D33753`, Figma `Primary` | palette-primary | primary | `var(--color-primary)` | exact, role matches | — |
| L Primary hover fill | `#D23755`, Figma `Primary-hover` | palette-primary-hover | primary-hover | `var(--color-primary-hover)` | exact | — |
| L Primary pressed fill | `#EB4C60`, Figma `Primary-pressed` | primary-pressed | primary-active | `var(--color-primary-active)` | exact | — |
| L Primary focus inner fill | `#D33753`, Figma `Primary-focus` | palette-primary | primary | `var(--color-primary)` | exact value; the focus fill reuses the primary role on purpose | — |
| L/S icon on Primary | `#FFFFFF` | shade-01 | on-primary | `var(--color-on-primary)` | exact | — |
| Secondary icon / chevron | `#222222` | shade-02 | text | `currentColor` from `var(--color-text)` | exact | monochrome glyph, so `currentColor` is allowed |
| L Secondary default fill | `#EBEBEB` (root `#DDDDDD` hidden) | neutral-02 | surface-muted | `var(--color-surface-muted)` | exact | root `#DDDDDD` is fully covered, so it is not painted |
| L Secondary hover fill | `#D3D3D3` | neutral-04 | surface-muted-hover | `var(--color-surface-muted-hover)` | exact | — |
| L Secondary pressed fill | `#C2C2C2` | none | surface-muted-hover | `var(--color-surface-muted-hover)` (#D3D3D3) | **differs by 17/255 per channel** | no variable and no primitive for `#C2C2C2`; the student approved `#D3D3D3` (colour plan Q2) |
| S default / focus fill | `#F2F2F2` | fills-…-tertiary | surface-subtle | `var(--color-surface-subtle)` | exact | — |
| S hover / pressed fill | `#EBEBEB` | neutral-02 | surface-muted | `var(--color-surface-muted)` | exact | — |
| Disabled fill (L and S) | `#F2F2F2` | fills-…-tertiary | surface-disabled | `var(--color-surface-disabled)` | exact | — |
| Disabled icon / chevron | `#C1C1C1` | none | text-disabled | `var(--color-text-disabled)` (#D3D3D3) | **differs by 18/255 per channel** | no variable and no primitive for `#C1C1C1`; approved `#D3D3D3` (colour plan Q2) |
| Focus gap + ring | `#FFFFFF` gap, `#222222` 2px border | shade-01 / shade-02 | surface / border-focus | `var(--color-surface)`, `var(--color-border-focus)` | exact | — |
| L Primary gradient images | `--gradient-selfmake-1/2/3` | — | gradient tokens | `background-image: var(--gradient-selfmake-…)` | exact Figma value from the kit | never written by hand |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: the frame's own background is `#F7F7F7` (`bg`); none of the button variants paint it, and the stories must show the buttons on that background.
- 같은 값의 후보가 여러 개일 때 선택 근거: `#EBEBEB` is also `border` and `#D3D3D3` is also `text-disabled`, but a fill is not a border or a text colour, so the fill roles from the approved colour plan are used.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: no new token is introduced by this plan; all roles come from colour plan revision 2.
- 토큰 생성 경로·검증 계획: `pnpm ds:apply-token-plan` already wrote `src/tokens/tokens.css`; `pnpm ds:guard` (G1) proves no primitive is used directly in the component CSS.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Person-in-circle (dark) `imgGroup` | `85470359181b74c8d193af53565927cb43ebd814` (white) / `f867f5199e189f3eed80de0769197dc2dd518fad` / `5cc1cdf5506b9411d73cb11ba8c8cd2ed64a090e` (dark) | 19×19 viewBox, stroke 1.5, two paths (circle r9.25 + head/shoulder) | L Secondary default (`f867f51…`), hover (`f867f51…`), pressed (`5cc1cdf…`) | not in Primary (white copy is used there) | read: yes |
| Person-in-circle (white) | `85470359181b74c8d193af53565927cb43ebd814`, `3c2effb24acf0d57f1693f967892e7baf70224aa`, `b8956f3148fde15124a28f77dabb9fe6b06ca422` | 19×19 or 20×20 viewBox, stroke 1.5, `#FFFFFF` | L Primary default / hover / pressed / focus | not in Secondary | read: yes |
| Person-in-circle (focus, dark) | `320c9f72c5034634ef8cf8874bfeb8f24788f43a` | 20×20 viewBox, stroke 1.5, `#222222` | L Secondary focus (`393:9502`) | — | read: yes |
| Person-in-circle (disabled) | `998f9b465659e97504a88e1f6b94bfc2cb2cc7c6` | 19×19 viewBox, stroke 1.5, `#C1C1C1` | L Disabled, both types | — | read: yes (colour becomes `text-disabled`) |
| Chevron left | inside `0ceafff654399e2c2c0a4896fbfea4d7806057d5` (S default), `20793e643941788e54a33280b767a913afa59944` (S hover), `c282d8cd36eb17e43fb19ea2d4ec0d9c23156e5b` (S pressed), `61dd62da7fed416ec8e4d4fac393e4d4a16fcf23` (S focus), `caba93a57c3343ed3889be43d50b37bf57504ca9` (S disabled) | 12×12 at 8,8 inside 28×28; stroke 1.5 (`1.425` when pressed); `#222222`, `#C1C1C1` when disabled | S Secondary, all five states | not in L, not in Primary | read: yes |
| Focus rings | `61dd62da…` (S, r18 black / r16 white) and the 2px border drawn in the L focus variants | 36×36 (S) and 44×44 (L) | `:focus-visible` | — | read: yes |

- The part renders whatever icon it is given; the glyphs above are the Figma specimens and the stories show them exactly (copied path data, monochrome via `currentColor`). No icon is drawn by hand or substituted.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Figma `Type` = Primary / Secondary | `primary` (default) · `secondary` — `ghost` and `danger` are removed (Q-03) | Chooses the red gradient fill or the grey fill | — | confirmed |
| `size` | Figma `Size` = L (40) / S (28) | `sm` (28px) · `lg` (40px, default); `md` is removed (Q-02) | Sets circle, icon and ring size | — | confirmed |
| `icon` | Figma icon layer | `ReactNode`; falls back to `children` | 19px glyph inside the 20px L slot (20px on focus), 12px on S; inherits `currentColor` | — | confirmed (Q-04) |
| `label` (required) | kit API + accessibility | `string` | `aria-label` and `title`; the button has no visible text | screen readers always have a name | confirmed (Q-01) |
| `children` | kit API | `ReactNode` | Used as the icon when `icon` is absent | — | confirmed (Q-01) |
| `onClick` + native attributes | kit API | `ButtonHTMLAttributes<HTMLButtonElement>` | Fires on click, Enter and Space (native) | native `disabled` blocks click and focus | confirmed (Q-01) |
| `type` | kit API | `"button"` default | Prevents accidental form submit | — | confirmed (Q-01) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| confirmed (Q-01) | The frame is not a component set and the part name is not decided. The layer is "Icon button" and a kit part with that role exists. | "Update IconButton" — one part, every current and future use changes (it is a starter part, so `pnpm ds:review IconButton` is needed after the build) / "New separate part" — keeps the old IconButton untouched, but two icon-button parts would exist | "Update the shared IconButton (Recommended)" (chosen in chat) — `component: IconButton` stays; the shared part changes for every consumer. | answered |
| Q-02 | Figma has two sizes only: 40px (L) and 28px (S). The kit part has sm 28 / md 32 / lg 40 with `md` as default. | "sm=28, lg=40, default lg; remove md" (matches Figma, no invented size) / "sm=28, md=40, default md; remove lg" (keeps a normal default name, `md` changes meaning) / "keep md=32 with today's look" (a size Figma does not show) | "sm 28 / lg 40, default lg (Recommended)" (chosen in chat) — `IconButtonSize` becomes `sm | lg`, default `lg`, 32px removed. | answered |
| Q-03 | Figma has Type Primary and Secondary only; the kit part also ships `ghost` and `danger`. | "Remove ghost and danger" (matches Figma) / "Keep them with today's styles" (two variants without a Figma source) | "Remove ghost and danger (Recommended)" (chosen in chat) — `IconButtonVariant` becomes `primary | secondary`. | answered |
| Q-04 | The student checked the docs page against the Figma set and asked for: the 19px glyph inside the L slot, the exact pressed/disabled colours, and a re-check of Secondary and Small. | "Match Figma exactly" — glyph 19px (20px on focus), stories on the Figma frame background `#F7F7F7`, no transition (Figma sends no motion); the two colours stay `#D3D3D3` because no Figma variable for `#C2C2C2` / `#C1C1C1` reaches the import (three imports: 13, 14 variables, neither colour) | "Match Figma exactly" (chosen in chat). Glyph, background and motion are applied in revision 2; the colour difference stays visible and is listed in the chat comparison table. | answered |

답을 받으면 사실·상태·토큰·API 표도 함께 갱신한다. 모든 필요한 질문이 해결된 경우에만 `open_questions: 0`을 기록한다. 사용자의 새 수정이 기존 승인 내용을 바꾸면 revision을 올리고 재검토 상태로 바꾼다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | L 40px circle, S 28px circle on `#F7F7F7` | Storybook canvas screenshot + computed style (fill, radius, size) | not run yet |
| 모든 상태·크기 | 15 combinations from §5 | Story `play` with real pointer hover/down and Tab focus; computed style per state | not run yet |
| 아이콘과 노출 조건 | 19px glyph in the L slot (20px on focus) / 12px chevron (S), white / `#222222` / `text-disabled` | DOM + screenshot against §7 assets | not run yet |
| 클릭·입력·선택 등 기능 | one `onClick` per click, Enter and Space | `play` with `fn()` and `userEvent` | not run yet |
| disabled / Tab / Focus | no click, no focus, ring only on `:focus-visible` | keyboard walk + `play` assertion that `onClick` is not called | not run yet |
| Nested parts identity | no nested kit part is imported by this plan | `ai:verify` DOM check | not run yet |
| Nested part → composite callback | not applicable (no nested parts) | — | — |
| 공통 규칙 및 기존 사용처 | G1–G16 clean, the Icon story example still renders | `pnpm ds:guard`, `pnpm typecheck` | not run yet |

필수 명령: `pnpm ai:check IconButton`, `pnpm ai:verify IconButton`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 update the shared `IconButton`; Q-02 `sm 28 / lg 40`, default `lg`; Q-03 remove `ghost` and `danger`; Q-04 19px glyph in the L slot, `#F7F7F7` story background and no motion (all chosen in chat).
- 승인한 revision: 1 (implemented), revision 2 awaiting approval.
- 구현 전에 남은 조건: the student's "Approve revision 2". The `#C2C2C2` / `#C1C1C1` values stay blocked until a Figma variable for each actually reaches the import.