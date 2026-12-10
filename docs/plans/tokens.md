---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=389-7765
palette_hash: 7433393432e1dff9bc330813e49f66595655121b324caf6d5194999bbabad642
content_hash: 290a4f39fadecab48ca9301f88e0f9ba0cd9618837fa9397759650b859ca2d8b
open_questions: 0
---
# 학생 색 역할 제안

색·글자 계획에는 부품 계획용 `source_kind`·`source_ref`를 추가하지 않는다. 머리말은 이 템플릿의 항목만 쓴다. `source_url`에는 가져온 노드 링크(`.ds/figma-variables.json`의 `nodes` 중 하나, 예: `?node-id=0-1`)를 적는다. 파일 링크만 적지 않는다.

글자는 기본값을 유지한다. 바꿀 때만 `docs/templates/typography-plan.md`를 사용한다. 글자 질문은 색 계획의 미해결 수에 섞지 않는다.

학생 Figma 파일/노드·조회 시점:
- File `kary-hw` (`ij8RmKRqczK5m62XTs9Sel`). Revision 1 read node `389:2752` (footer, 2026-12-08). Revision 2 adds node `389:7765` (Selfmake icon-button frame, read 2026-12-10 by the AI with `pnpm ds:figma "<node URL>"`, 0 Figma calls — the cached read from the chat check was reused).
- Revision 2 import output: `389:7765: 13 variables`; `Added: none · Changed: none · Kept: 43`; gradients re-converted for `--gradient-selfmake-1/2/3`. The samples were removed again by `pnpm ds:tokens`, and every role below is approved work from revision 1 plus the changes and additions listed here.
- Primitive values are read from the generated `src/tokens/tokens.css` and match the raw values in the table.

역할 선택의 근거와 학생이 결정할 질문:
- **Why primary changes.** Revision 1 mapped `primary` to `primary-02 #FF385C` because no darker brand step was imported then (its Q1 placeholder). The icon-button frame imports the same Figma file's `Primary #D33753`, `Primary-hover #D23755` and `Primary-pressed #EB4C60`, and the part paints exactly those three values on its Primary variants (`393:9506` layered under `--gradient-selfmake-1`, `414:1903` under `--gradient-selfmake-2`, `414:1910` under `--gradient-selfmake-3`). So `primary`, `primary-hover` and `primary-active` move to the Figma-declared brand steps instead of the #FF385C placeholder.
- **Why the grey fill roles are new.** The button's Secondary variants use greys that no existing role owns: `#EBEBEB` (default fill of `393:9506`) is the value of `border` today, and `#D3D3D3` (hover fill of `393:9504`) is the value of `text-disabled`. Same values, different job, so they become fill roles rather than borrowing a border/text role.
- **S size is lighter.** The small button's assets fill `#F2F2F2` (default and focus, `402:69` / `402:81`) and `#EBEBEB` on hover (`402:73`). `#F2F2F2` is also the disabled fill of both sizes (`393:9503`, `414:1917`, `402:87`), so one role carries the disabled fill and one carries the small-button default fill.
- **Focus ring.** The 44px focus circle is white with a 2px `#222222` border (`393:9502`, `414:1924`); `#222222` is `shade-02`, which `text` already uses. The ring is a border, so it gets `border-focus` instead of borrowing `text`.
- **Two raw fills stay without a role.** Pressed-Secondary `#C2C2C2` (`393:9505`) and the disabled icon stroke `#C1C1C1` (`998f9b4…` in `393:9503`, `414:1917`, `402:87`) are plain fills in the design, not variables. The student added `Secondary-pressed` and `Icon-disabled` in Figma, but the MCP returned only the 13 bound variables it returned before and never sent these two (two fresh imports, same result). By the student's choice (Q2) both details use `text-disabled #D3D3D3`: Secondary pressed paints `surface-muted-hover` (so pressed looks like hover) and the disabled icon paints `text-disabled`. This is lighter than the design and is recorded as a known difference, not a rounded colour.
- Not mapped anywhere: `neutral-08 #5E5E5E` (only the revision-1 status placeholders), `shade-02-30` (translucent), `var-sds-color-icon-default-default #FFFFFF`, `neutral-03 #DDDDDD` (drawn under the `#EBEBEB` inner layer of `393:9506`, which covers it completely, so it never shows), `primary-focus #D33753` (the focus inner fill equals `primary`), `primary-02 #FF385C` (the former placeholder).

Figma에 이미 선언된 semantic 역할은 아래 표에 중복 지정하지 않는다.
표의 primitive 이름과 값은 학생 토큰 계산 결과에서 가져온다. 여러 역할에 같은 primitive를 쓰려면 각각 이유를 제시한다.
노드 칸에는 가져온 Figma 노드 번호(예: `0:1`, `.ds/figma-variables.json`의 `nodes` 중 하나)를 적는다. `figma-white` 같은 변수 id를 적지 않는다.
Figma에 같은 이름의 semantic 역할로 선언되지 않은 매핑은 AI의 제안이다. 첫 초안은 `open_questions: 1` 이상으로 둔다. 역할마다 따로 묻지 않는다. Figma 이름·용도로 만든 추천 표(역할 → 색, 이유)를 대화창에 보여 주고 `ask_user_question` 한 번으로 "Use these roles (Recommended)" / "Change some roles"를 묻는다. 바꾸겠다고 하면 그 역할만 선택지로 다시 묻는다. 답은 `Q: … → A: … (AI proposal, chosen in chat)`으로 기록한다. 사실과 다르게 "추론 없음"이라고 쓰지 않는다.

색은 AI가 `pnpm ds:figma "<링크>"`로 직접 가져온다(학생은 허락 창만 누른다). 이미 가져온 색에 합쳐지고 Added / Changed / Kept 줄이 나온다.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | fills-vibrant-use-plus-lighter-darker-quaternary | 389:2752 | #F7F7F7 | Measured page/footer container background of variant 3341:3003 is exactly this imported value. |
| surface | shade-01 | 389:2752 | #FFFFFF | Only white in the palette; flat panels/cards sit on the #F7F7F7 page background. Also the white disc around the focus ring of 393:9502 / 414:1924. |
| surface-raised | shade-01 | 389:2752 | #FFFFFF | Nothing lighter than white is imported, so raised surfaces reuse shade-01 — same value, different role (elevation is carried by `--shadow-*`, not by colour). |
| border | neutral-02 | 389:2752 | #EBEBEB | Measured container border of variant 3341:3003 is exactly #EBEBEB. |
| border-strong | neutral-03 | 389:2752 | #DDDDDD | Next darker step of the imported neutral ramp; #DDDDDD is also measured as a divider/placeholder fill in the same variant. |
| text | shade-02 | 389:2752 | #222222 | Measured main text/icon colour and the dark container background of variant 3341:3003 are exactly #222222. Also the icon stroke of the Secondary button (f867f51…, 5cc1cdf…) and of the small chevron. |
| text-secondary | neutral-07 | 389:2752 | #717171 | Only mid-dark step of the imported neutral ramp; the measured secondary text #6C6C6C has no exactly equal primitive. |
| text-disabled | neutral-04 | 389:2752 | #D3D3D3 | No disabled colour is declared in Figma; lightest remaining neutral step, kept distinct from border/border-strong. Low contrast on white — `--prepare` computes the exact ratio. |
| primary | palette-primary | 389:7765 | #D33753 | Figma variable `Primary`. The Primary button base fill of 393:9506 / 414:1896 is exactly this value (the gradient image sits on top of it). Takes over from the #FF385C placeholder of revision 1 (its Q1). |
| primary-hover | palette-primary-hover | 389:7765 | #D23755 | Figma variable `Primary-hover`, the hover fill of 414:1903. |
| primary-active | primary-pressed | 389:7765 | #EB4C60 | Figma variable `Primary-pressed`, the pressed fill of 414:1910. `primary-active` is the kit's pressed role. |
| on-primary | shade-01 | 389:2752 | #FFFFFF | White is the imported icon colour used on dark fills; the icon stroke on the Primary button is #FFFFFF (8547035…, b8956f3…). |
| danger | error-02 | 389:2752 | #C13515 | The Figma variable name itself declares it error. |
| success | neutral-08 | 389:2752 | #5E5E5E | **Revision-1 Q2 placeholder** — no green is declared in the palette; the value only makes the role exist and stays visibly different from danger and primary. |
| warning | neutral-08 | 389:2752 | #5E5E5E | **Revision-1 Q2 placeholder** — no amber is declared in the palette; same neutral placeholder as success. |
| info | neutral-08 | 389:2752 | #5E5E5E | **Revision-1 Q2 placeholder** — no blue is declared in the palette; same neutral placeholder as success. |
| surface-muted | neutral-02 | 389:7765 | #EBEBEB | Secondary button default fill (inner layer of 393:9506) and the small-button hover fill (402:73). Same value as `border`; this is a fill role, not a border. |
| surface-muted-hover | neutral-04 | 389:7765 | #D3D3D3 | Secondary button hover fill (393:9504). Same value as `text-disabled`; this is a fill role, not a text role. |
| surface-subtle | fills-vibrant-use-plus-lighter-darker-tertiary | 389:7765 | #F2F2F2 | Small button default and focus fill (402:69, 402:81). |
| surface-disabled | fills-vibrant-use-plus-lighter-darker-tertiary | 389:7765 | #F2F2F2 | Disabled button fill of both sizes (393:9503, 414:1917, 402:87). Same value as `surface-subtle`; different state and different role. |
| border-focus | shade-02 | 389:7765 | #222222 | 2px focus-ring border of the 44px focus circle (393:9502, 414:1924). Same value as `text`; this is a border role. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 14.85:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.56:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.40:1 | disabled (exempt) |
| text-disabled | surface | 1.50:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.50:1 | disabled (exempt) |
| on-primary | primary | 4.73:1 | pass |
| on-primary | primary-hover | 4.75:1 | pass |
| on-primary | primary-active | 3.66:1 | warning |
| danger | bg | 5.18:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 6.05:1 | pass |
| warning | surface | 6.48:1 | pass |
| success | bg | 6.05:1 | pass |
| success | surface | 6.48:1 | pass |
| info | bg | 6.05:1 | pass |
| info | surface | 6.48:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- 질문에 대한 학생 결정과 선택 이유:
  - Q (revision 1): Use the recommended 16-role table? → A: "Use these roles (Recommended)" (AI proposal, chosen in chat)
  - Q (revision 1): primary-hover, primary-active, success, warning and info have no colour in the imported Figma palette — use placeholders now, or add the colours in Figma first? → A: "Use the placeholders for now (Recommended)" (AI proposal, chosen in chat)
  - Q1 (revision 2): Use the recommended role table (primary → #D33753, primary-hover → #D23755, primary-active → #EB4C60, plus surface-muted #EBEBEB, surface-muted-hover #D3D3D3, surface-subtle #F2F2F2, surface-disabled #F2F2F2, border-focus #222222)? → A: "Use these roles (Recommended)" (AI proposal, chosen in chat)
  - Q2 (revision 2): Pressed-Secondary #C2C2C2 and the disabled icon #C1C1C1 have no Figma variable and no equal primitive — add them in Figma and import again, or leave those two out of the button plan for now? → A: "Add them in Figma, import again (Recommended)" (chosen in chat), then after two imports returned the same 13 variables: Q "how should the two unimportable colours be handled?" → A: "Use #D3D3D3 for both (Recommended)" (chosen in chat). Pressed Secondary paints `surface-muted-hover`, the disabled icon paints `text-disabled`; both are lighter than the design and stay a known difference.
- 학생의 실제 대화 답변과 해당 역할을 기록하고 반영한 뒤에만 open_questions를 0으로 줄인다. AI가 스스로 답하거나 질문을 없애지 않는다.
- `pnpm ds:apply-token-plan --prepare`로 대비표와 해시를 고정한다. 이 명령은 승인하지 않는다.
- 질문은 `ask_user_question` 선택지로 묻고 답은 AI가 여기에 `Q: … → A: … (chosen in chat)`으로 기록한다. 준비 뒤 AI가 역할→색을 대화창에 짧게 요약하고 "Approve revision N" / "Change something"으로 승인을 묻는다. 학생이 승인을 고른 뒤에만 AI가 `status: approved` 한 줄을 쓰고 `pnpm ds:apply-token-plan`을 실행한다. 학생에게 이 파일을 열어 고치라고 하지 않는다. JSON을 직접 편집하지 않는다.
- 승인 후 내용 변경은 새 revision과 재검토가 필요하다. AI는 학생의 승인 선택 없이 approved를 쓰지 않는다.