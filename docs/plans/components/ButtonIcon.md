---
kind: component
component: ButtonIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=420-8330&m=dev
scope_nodes: [420:8311, 420:8309, 420:8310, 420:8308, 420:8307, 420:8306]
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

부품 이름: `component: ButtonIcon`. Q-01: the student asked for a separate round icon button after being shown that `IconButton` + `Icon` already covers this. The kit rule is to reuse a part with the same role; the student chose a second part anyway, so the record is explicit: **this duplicates `IconButton`** and exists by the student's decision.

범위: one button, 40×40 circle, six glyph names taken from the Figma set `420:8330`. The frame draws glyphs only; the button itself (circle, states) follows the kit's approved `IconButton` look so the two parts do not disagree visually.

## 1. 요청과 적용 규칙

- 요청한 작업: "Create a brand-new `ButtonIcon` component ... dedicated to these 6 icon variants (profile | menu | search | redirect | previous | next), supporting standard `<button>` props". The student then confirmed "还是要单独的 ButtonIcon".
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 (R01~R09) / `docs/ai-design-system-spec.md` 버전 1.1 (C03~C12, P04~P07, P11).
- Figma 자료: the six glyph sources are already read (facts `418-8330*`, §6 of `docs/plans/components/Icon.md` revision 3) and already live in `Icon`. No new Figma read is needed.
- 대상 코드 기준: `src/components/Icon` (glyph registry, `name` union), `src/components/IconButton` (shape, ring, disabled look), `src/tokens/tokens.css`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma frame `420:8330` holds six 24×24 glyphs only; no button is drawn | A round button that shows one of those six glyphs. | confirmed (Q-01) |
| 누를 수 있는 영역 | No hit layer in the frame | The whole 40×40 circle. | confirmed (Q-01) |
| 클릭/선택/열림 동작 | Nothing drawn | Native `<button type="button">`; `onClick` and every native attribute pass through. No toggle state. | confirmed (Q-01) |
| 키보드·포커스 범위 | No focus variant in the icon frame; `IconButton` focus = 2px `#222222` ring outside a 2px white gap | Same ring rule as the approved `IconButton`, drawn on `:focus-visible` only. | confirmed (Q-01) |
| disabled 동작 | No disabled variant in the icon frame; `IconButton` disabled = `#F2F2F2` fill, `#C1C1C1`-ish glyph → approved `text-disabled` | Native `disabled`; surface `--color-surface-disabled`, glyph `--color-text-disabled`. | confirmed (Q-01) |
| 배경·캔버스 | Glyphs are transparent | Circle `--color-surface-muted` on the page background; the glyph inherits the button's colour. | confirmed (Q-01) |

## 3. 기존 부품과 변경 범위

- 같은 역할의 기존 부품: `IconButton` (round, 40/28, five states, reviewed). This plan deliberately adds a second part (Q-01). The duplication is recorded, not hidden.
- 재사용: the glyphs come from `Icon`, not from a copy — `ButtonIcon` renders `<Icon name={name} />`.
- 새 파일: `src/components/ButtonIcon/ButtonIcon.tsx`, `ButtonIcon.css`, `ButtonIcon.stories.tsx`, `index.ts`.
- 기존 파일 변경: 없음. `Icon`과 `IconButton`은 손대지 않는다 (IconButton의 승인 유지).
- 사람 검수: build 뒤 `pnpm ds:review ButtonIcon`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | all six | `Icon { name="profile" }` 이고 같은 방식으로 menu·search·redirect·previous·next 를 넘긴다 | confirmed |

- 이유: the glyphs are already drawn by `Icon`; copying their paths into this part would be a second source of the same art. `Icon` is a kit component, not a Figma instance, so the instance column is `—` per the template.

## 5. Figma 상태·크기 전체 목록

One size: 40×40 circle, radius `--radius-full`, 20px glyph slot (the `IconButton` `lg` slot). No Figma interaction states exist for this frame, so the states come from the approved `IconButton` rules.

| 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본과 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| six glyphs · default | Icon §6 (Figma paths) | resting | whole circle | fill `--color-surface-muted`, glyph `--color-text` | one of six | `name` prop → `Icon` | confirmed (Q-01) |
| · hover | IconButton §5 (approved) | `:hover` | whole circle | fill `--color-surface-muted-hover` | same glyph | `:hover` | confirmed (Q-01) |
| · focus | IconButton §5 (approved) | `:focus-visible` | whole button | 2px `--color-surface` border + 2px `--color-border-focus` outline | same glyph | `:focus-visible` | confirmed (Q-01) |
| · disabled | IconButton §5 (approved) | `disabled` | whole circle | fill `--color-surface-disabled`, glyph `--color-text-disabled` | same glyph | `:disabled` | confirmed (Q-01) |

- 없는 상태: selected / pressed-specific colour / loading 은 어느 원본에도 없다. `:active`는 별도 색을 만들지 않는다.

## 6. 원본 아이콘·asset

| asset / Figma 노드 | 원본 | 크기·색·stroke·회전 | 나타나는 상태 | 나타나지 않는 상태 | 확인 여부 |
|---|---|---|---|---|---|
| profile / `418:8311` | Figma path, `Icon` registry | 24 그리드, currentColor, 1.5 | all | — | Icon revision 3에서 확인 |
| menu / `418:8309` | 위와 같음 | 위와 같음 | all | — | 〃 |
| search / `418:8310` | kit `search` 글리프 (학생 Q-03 선택) | 16 그리드 | all | — | 〃 |
| redirect / `418:8308` | Figma path | 24 그리드 | all | — | 〃 |
| previous / `418:8307` | Figma path | 24 그리드 | all | — | 〃 |
| next / `418:8306` | Figma path | 24 그리드 | all | — | 〃 |

## 7. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | 원본/토큰 | primitive | semantic/layout 역할 | 값 | 일치 여부 | 비고 |
|---|---|---|---|---|---|---|
| circle, default | `--color-surface-muted` | `--color-neutral-02` | muted surface | `#EBEBEB` | IconButton와 동일 역할 | 사용 |
| circle, hover | `--color-surface-muted-hover` | `--color-neutral-04` | muted hover | `#D3D3D3` | 동일 | 사용 |
| glyph | `--color-text` (inherit) | `--color-shade-02` | text | `#222222` | 동일 | 사용 |
| focus ring | `--color-border-focus` + `--color-surface` | `--color-shade-02`, white | ring | `#222222` / `#FFFFFF` | IconButton와 동일 | 사용 |
| disabled | `--color-surface-disabled`, `--color-text-disabled` | `--color-neutral-04` 계열 | disabled | 승인값 | 동일 | 사용 |
| size 40 / slot 20 / radius | `--spacing` ×10, ×5, `--radius-full` | 해당 없음 | layout | 40/20/9999 | IconButton와 동일 | 사용 |

- 새 색을 만들지 않는다. Icon frame에 색 차이가 없으므로 색 Q&A가 없다.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled | 사용자 확정 |
|---|---|---|---|---|---|
| name | Icon registry (여섯) | 필수; profile/menu/search/redirect/previous/next | `<Icon name={name} />`를 슬롯에 렌더 | 조작 없음 | confirmed (Q-02) |
| label | IconButton 규약 | 필수 string | `aria-label`과 `title` | 접근 이름 | confirmed (Q-01) |
| type / native attrs | 키트 규약 | `type="button"` 기본 | 네이티브 속성 전달 (`onClick`, `disabled`, `aria-*`) | 네이티브 | confirmed (Q-01) |
| className / style / children | kit 규칙 | 제공하지 않음 | 페이지가 외관을 덮지 않는다 | — | 확인 |

- 클래스: `ds-buttonicon`, `ds-buttonicon__icon`, `data-testid="ds-buttonicon"`. 글리프는 장식(`decorative`)이고 이름은 `label`이 소유한다.

## 9. Q&A와 사용자 결정

| 질문 ID | 당시 미확정 항목 | 결정 반영 및 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 기존 `IconButton` 조합으로 충분한데 새 부품을 만들지 | 학생이 별도 부품을 선택. 중복임을 계획에 기록하고, 모양·상태는 `IconButton`과 같게 맞춘다 | "还是要单独的 ButtonIcon" (2026-12-10, 채팅) | resolved |
| Q-02 | 글리프를 복사할지 `Icon`을 쓸지 | `Icon`을 중첩 부품으로 사용 (같은 그림의 두 번째 사본을 만들지 않는다) | AI 해석 — kit의 단일 출처 규칙 (§4) | resolved |

## 10. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 여섯 글리프 | 각 `name`이 해당 SVG를 렌더 | story play: `data-testid="ds-icon"`의 `viewBox`/path 대조 | 미실행 |
| 치수·모양 | 40×40, radius 9999, 글리프 20 | computed width/height/border-radius | 미실행 |
| 상태 | hover/ focus / disabled 색이 위 표와 같다 | computed style + `:focus-visible` 검사 | 미실행 |
| 접근성 | `aria-label` = label, Tab 1회, Enter/Space로 `onClick` 1회, disabled 미호출 | userEvent + `fn()` | 미실행 |
| 중복 기록 | `IconButton`의 코드·스토리·승인이 변하지 않음 | catalog `IconButton` 상태가 `approved_scope` 유지 | 미실행 |

- 필수 명령: `pnpm ai:verify ButtonIcon`, `pnpm typecheck`, `pnpm ds:guard`, `pnpm ds:docs`, `pnpm ds:catalog ButtonIcon`.

## 11. 사용자 검토

- revision 1 근거: Q-01 사용자 답변. 사용자 질문 0개.
- 현재 상태: `review-required`. 승인 전에는 `src/components/ButtonIcon/*`를 만들지 않는다.
- 승인 후: 구현 → 검사 → 학생 `pnpm ds:review ButtonIcon`.