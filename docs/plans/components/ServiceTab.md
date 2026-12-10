---
kind: component
component: ServiceTab
revision: 5
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=418-3150&m=dev
scope_nodes: [418:3148, 418:3147, 418:3149]
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

부품 이름: `component: ServiceTab`. Revision 2 built the Default state. This revision adds the `selected` state, the hover state and the click that moves the selection, using approved tokens in place of the three colours that Figma does not expose as variables (Q-04).

범위: one size (60 wide, 93 tall) and three statuses: Default, Hover, Selected. The three Figma values `#FCEDED`, `#C72D65` and `rgba(241,164,164,0.2)` are still not tokens; the student approved a token-based treatment for them (Q-04). The deviation is recorded in §5 and §7, not hidden.

출처: file `kary-hw` (`ij8RmKRqczK5m62XTs9Sel`), node `418:3150`, read by the kit on 2026-12-10; all three statuses read in detail. Three `pnpm ds:figma` imports that day returned 0 new variables from this node.

## 1. 요청과 적용 규칙

- 요청한 작업: "Make `ServiceTab` and the `Components/ServiceTab/Group` story fully interactive so clicking any tab selects it." The student then chose "用已批准 token 先做交互选中" (2026-12-10, chat) for the colours that cannot be tokens.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 (R01~R09) / `docs/ai-design-system-spec.md` 버전 1.1 (C03~C12, P04~P07, P11).
- 대상 코드·토큰 기준: `src/components/ServiceTab/*`, `src/tokens/tokens.css` (21 semantic roles; `--color-primary`, `--color-surface`, `--color-surface-muted`, `--color-on-primary`, `--font-type-body-copy-16pt-semibold`).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma frame "Service tab": 60-wide column, 62×62 tile with a picture, 16px label under it | One entry of the service/category row. | confirmed (Q-01, rev 1) |
| 누를 수 있는 영역 | No hit layer; the whole column is one frame | The whole column is the button. | confirmed (Q-03, rev 1) |
| 클릭/선택 동작 | Figma draws `Status=Selected` but no behaviour | Native `<button type="button">` with `aria-pressed={selected}`; `onSelect` reports the press. The component is controlled: it does not store the selection itself. | confirmed (Q-05) |
| 키보드·포커스 범위 | No focus variant in the frame | Native button focus (Tab, Enter, Space). No custom ring is invented. | confirmed (Q-05) |
| disabled 동작 | No disabled variant | No disabled style; the native attribute still works. | confirmed (Q-03, rev 1) |
| 배경·캔버스 | Tile `bg-white`; column transparent; row sits on the hero photo | Opaque white tile, transparent column, white label. | confirmed (Q-01, rev 1) |

## 3. 기존 부품과 변경 범위

- 대조한 기존 부품: `Tabs` cannot draw a picture tile or a white label and needs a panel per tab; `Tag` is a one-line label. No existing part changes (Q-01, rev 1).
- 변경할 파일: `src/components/ServiceTab/ServiceTab.tsx` (add `selected`), `ServiceTab.css` (hover, selected, focus colours), `ServiceTab.stories.tsx` (stateful `Group`).
- 기존 파일 변경: 없음. 다른 부품은 손대지 않는다.
- 사람 검수: build 뒤 `pnpm ds:review ServiceTab`을 다시 실행해야 한다 (코드·스토리가 바뀌므로 기존 승인은 무효).

## 4. Nested parts

The three statuses contain frames, one text layer and one picture. No Figma instance of another catalog part → no nested-part row.

## 5. Figma 상태·크기 전체 목록

One size: column 60×93, gap 12, tile 62×62 (overflows the 60 column by 1px each side), radius 12, padding 6, media slot 48×48.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 418:3148 · Default | facts + variant code | resting | whole column | tile `#FFFFFF` = `--color-surface`; slot 48×48, no border, no wash; label 16px Regular 400 `#FFFFFF` | caller's `icon` | `.ds-servicetab` default | confirmed (Q-01) |
| 418:3147 · Hover | facts + variant code | `:hover` | the tile | Figma `#FCEDED` → 대체 `--color-surface-muted` (Q-04 deviation: 회색 계열, 분홍 아님) | same slot | `.ds-servicetab:hover .ds-servicetab__tile` | confirmed (Q-04) |
| 418:3149 · Selected | facts + variant code | `selected` prop | media slot + label | Figma 1.5px `#C72D65` → 대체 `--color-primary`; Figma `rgba(241,164,164,0.2)` → 같은 `--color-primary` + `opacity: .2`; radius 6 = `calc(var(--spacing) * 1.5)`; label Semibold 590 | same slot | `[aria-pressed="true"]` | confirmed (Q-04) |

- 대체(temporary) 표시: 세 값이 토큰이 되면 revision 4에서 정확한 색으로 교체한다. 지금 값은 §7 표에 그대로 남긴다.
- 없는 상태 판단: focus·pressed·disabled 변형은 프레임에 없다. focus는 브라우저 기본, disabled는 네이티브만.
- 미조회: "Gradient 03" 값은 Figma가 보내지 않았고 세 변형 코드에도 그라디언트가 없다. 사용하지 않는다.

## 6. 원본 아이콘·asset

| asset / Figma 노드 | 원본 | 크기·색·stroke·회전 | 나타나는 상태 | 나타나지 않는 상태 | 확인 여부 |
|---|---|---|---|---|---|
| Service picture / `418:3134`, `418:3129` | PNG, 48×48 슬롯에 그림 | 48×48, no stroke | 세 상태 | — | 읽음; 부품 asset 아님 (호출자 제공) |
| 학생 그림 5장 | `my-assets/images/typeall.svg`, `typehomes.svg`, `typeexperiences.svg`, `typeservices.svg`, `typehotels.svg` | 48×48, 단색 계열 SVG | Group 스토리 전부 | — | `pnpm assets` 확인 완료 |

## 7. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | 원본 값 | primitive | semantic/layout 역할 | 현재 해석 값 | 값·역할 일치 여부 | 결정 반영·후속 확인 |
|---|---|---|---|---|---|---|
| tile surface, Default | `#FFFFFF` | `--color-shade-01` | `--color-surface` | `#FFFFFF` | 값 일치 | 사용 |
| label, Default·Hover | `#FFFFFF` | `--color-shade-01` | `--color-text` | `#222222` | 값 불일치 (deviation) | Q-06: 학생이 어두운 글자로 변경 |
| tile surface, Hover | `#FCEDED` | `--color-palette-primary` (간접) | `--color-primary` + `opacity: .1` 오버레이 | `#D33753` 10% → 옅은 분홍 | 값 불일치 (deviation) | Q-07: 회색 대신 분홍 계열로 변경 |
| slot border, Selected | `#C72D65` | `--color-palette-primary` (간접) | `--color-primary` | `#D33753` | 값 불일치 (deviation) | Q-04 대체; revision 4에서 교체 |
| slot wash, Selected | `rgba(241,164,164,0.2)` | `--color-palette-primary` (간접) | `--color-primary` + `opacity: .2` | `#D33753` at 20% | 값 불일치 (deviation) | Q-04 대체; revision 4에서 교체 |
| label, Selected | semibold | 해당 없음 | `--font-type-body-copy-16pt-semibold`, `font-weight: 590` | 590 | Figma와 일치 | 사용 |
| radius 6 (Selected slot) | 6px | 해당 없음 | `calc(var(--spacing) * 1.5)` | 6px | layout 토큰 식 | 사용 |

- `opacity`는 색이 아니라 합성 값이며 `color-mix`도 hex도 쓰지 않는다. wash는 `::before` 레이어로 그림 **뒤**에 깔린다 (Figma와 같은 순서).
- 세 원본 값은 지우지 않고 이 표에 남긴다. 토큰이 생기면 revision 4가 이 세 줄만 교체한다.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| label | Figma text layer `418:3136` | 필수 string | 타일 아래 16px 라벨 | 버튼 이름의 일부 | confirmed (rev 1) |
| icon | Figma 컴포넌트 자체 prop | 선택 ReactNode | 48×48 슬롯에 렌더 | 장식 그림은 호출자가 `alt=""` | confirmed (rev 1) |
| selected | `Status=Selected` | 기본 false | `aria-pressed` + 테두리·wash·Semibold | 포커스 대상 아님 | confirmed (Q-05) |
| onSelect | 클릭 동작 | 선택 콜백 | 클릭 시 호출. 스스로 상태를 바꾸지 않는다 | 네이티브 Enter/Space | confirmed (Q-05) |
| type / native attributes | 키트 규약 | `type="button"` 기본 | 네이티브 속성 전달 | 네이티브 | 확인 |
| className / style / children | kit 규칙 | 제공하지 않음 | 페이지가 외관을 덮지 않는다 | — | 확인 |

## 9. Q&A와 사용자 결정

| 질문 ID | 당시 미확정 항목 | 결정 반영 및 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 새 부품 여부 | 새 부품 `ServiceTab` | "New part named ServiceTab" (2026-12-10) | resolved |
| Q-02 | 변수 아닌 세 색 | 세 번의 import 모두 새 변수 0개 → revision 2는 Default만 | "you help me to do i dont want to do" (2026-12-10) | resolved |
| Q-03 | 클릭 동작 | 네이티브 button + `onSelect` | "A button with selected + onSelect" (2026-12-10) | resolved |
| Q-04 | Selected/Hover 외관을 지금 어떻게 그릴지 | 승인된 토큰으로 대체: 테두리 `--color-primary`, wash `--color-primary` + `opacity: .2`, hover `--color-surface-muted`. 값은 Figma와 다르며 revision 4에서 교체 | "用已批准 token 先做交互选中" (2026-12-10, 채팅) | resolved |
| Q-05 | `aria-pressed` 방식 | `aria-pressed={selected}` (탭 패널 패턴 아님) | "A button with selected + onSelect" (2026-12-10) | resolved |
| Q-06 | 밝은 배경에서 흰 라벨이 보이지 않음 | 라벨 색을 `--color-text`(#222222)로 바꾼다. Figma의 흰색은 사진 위 전제이며, 학생이 밝은 배경을 원해 변경 | "标签改成深色字" (2026-12-10, 채팅) | resolved |
| Q-07 | Hover가 회색(`--color-surface-muted`)이라 Figma의 분홍과 다름 | `--color-primary`를 `opacity: .1` 오버레이로 깔아 옅은 분홍을 만든다. hex·color-mix 없음. 정확한 `#FCEDED`는 토큰이 생기면 교체 | "hover i want pink" (2026-12-10, 채팅) | resolved |

## 10. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 선택 이동 | 클릭한 탭만 `aria-pressed="true"` | Group play: 5번 클릭 후 상태·속성 확인 | 미실행 |
| 선택 외관 | 테두리 `--color-primary`, wash `opacity: .2`, 라벨 590 | computed `border-color`, `::before` opacity, `font-weight` | 미실행 |
| hover | 타일 배경 `--color-surface-muted` | computed `background-color` | 미실행 |
| 기본 외관·치수 | 62×62 타일, 48 슬롯, 60 컬럼, gap 12 | 기존 checkTab 유지 | 미실행 |
| 접근성 | 버튼 이름 = label, Enter/Space로 `onSelect` 1회 | userEvent keyboard | 미실행 |
| 그림 로딩 | 5장 모두 `naturalWidth === 48` | waitFor + naturalWidth | 미실행 |

- 필수 명령: `pnpm ai:verify ServiceTab`, `pnpm ds:verify`, `pnpm typecheck`, `pnpm ds:guard`.
- 학생 검수: `pnpm ds:review ServiceTab` (스토리·코드가 바뀌었으므로 다시).

## 11. 사용자 검토

- revision 3 근거: Q-04 사용자 답변(2026-12-10 채팅). 사용자 질문 0개.
- 현재 상태: `review-required`. 승인 전에는 `src/components/ServiceTab/*`를 수정하지 않는다.
- 승인 후: 구현 → `ai:verify` / `ds:verify` / `typecheck` / `guard` → 학생 재검수 → 페이지에서 사용.