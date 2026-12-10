---
kind: component
component: Footer
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ij8RmKRqczK5m62XTs9Sel/kary-hw?node-id=389-2752
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

부품 이름: `Footer` (하나의 Figma 링크 = 하나의 부품). 학생이 대화에서 "Footer (one part)"를 골랐다 — 이 노드의 두 블록(A Inspiration, B Footer)을 하나의 복합 부품으로 만든다.

범위: `scope_nodes` 줄 없음 — 이 노드에는 변형이 하나(`3341:3003` base)뿐이고 학생이 전체를 요청했다.

출처: `source_kind: figma` + `source_url` (학생 Figma 노드). `starter-spec`·`starter-fix` 아님.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node `389:2752`("footer area", 1440×1100)를 새 키트 부품 `Footer`로 구현. 학생 메시지: "Implement this design from Figma."
- 읽은 공통 규칙: `docs/ai-component-workflow.md` **버전 1.0** / R01–R09 전부 적용 (R01 색 값·역할 대조, R02 상태=차이+이벤트, R03 아이콘 임의 생성 금지, R04 실제 역할 수행, R05 동일 역할 원본 재사용 조사, R06 Storybook 실제 렌더, R07 새 컴포넌트에도 같은 규칙, R08 토큰 낭비 금지, R09 LLM 사용량 낭비 금지).
- 읽은 스펙: `docs/ai-design-system-spec.md` **버전 1.1** (버전·적용 대상 확인, §1–2 입력 계약).
- 함께 읽은 것: `docs/ai/work-card.md` v1 §§0–7, `docs/templates/component-plan.md`, `.claude/rules/design-tokens.md`(생성 파일, 해시 `db779a9dc7bcdaeb`).
- Figma 파일·노드·조회 시점·캐시 여부: 파일 `kary-hw`(`ij8RmKRqczK5m62XTs9Sel`), part node `389:2752`, 변형 `3341:3003`. 2026-12-08 프롬프트 훅 사전 분석 + kit facts 캐시(`pnpm ds:figma`가 "0 Figma calls, the kit read this node in the last 10 minutes" 보고). 읽은 파일: `node_modules/.cache/ds-figma/facts-ij8RmKRqczK5m62XTs9Sel-389-2752.md` 와 훅이 지명한 변형 파일 `facts-ij8RmKRqczK5m62XTs9Sel-389-2752-3341-3003.tsx`(585줄 전체: 1–206, 205–279, 279–378, 377–585). `ctx-*.json`·`.ds/*.json`·다른 부품 계획은 읽지 않았다. SVG asset 6개는 2026-12-08 Figma 데스크톱이 열린 상태에서 `http://localhost:3845/assets/*.svg` 로 조회(curl, viewBox·fill·stroke만 확인).
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` — 승인된 `docs/plans/tokens.md` revision 1 적용 뒤 (`pnpm ds:apply-token-plan` 완료, primitive 12 · semantic 16 · layout 62; palette_hash `10b19a90aee17c893a0506c49d457965a41da7d20eafb9ca8a74c503c3590cbc`, content_hash `9acea25b3938cd626048e9f0b4abce01ac7481e6ce299c6b59fc90ab1b1a8646`). 카탈로그 읽기 시점 tokensHash `ee028f895548793211814d89cbe6107a6c0eba5dc4f775e4a7e734e90a59478b`. 기존 부품 상태: `Tabs`·`Text`·`Link`·`Button` 모두 `Status: starter`(API supported) — `pnpm ds:catalog`으로 확인.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 루트 `3341:3003` "footer area" 1440×1100 = 두 블록: A `389:7517/389:7203`(bg #F7F7F7, p48, h359: 제목 + Tab List + 구분선 + Tab Panel) 과 B `389:7358` "Footer"(bg #F7F7F7, pb80: 3단 링크 + 하단 바) | 사이트 바닥글 복합 부품. `<footer>` 루트 하나에 A·B를 순서대로 렌더 | 확정: 대화에서 "Footer (one part)" 선택 |
| 누를 수 있는 영역 | Tab 8개(`389:7215,7218,7220,7222,7224,7226,7228,7230`), Show more 버튼(`389:7351`), 도시 링크 17개(`389:7246…7344`), 섹션 링크 27개(Support 8 `389:7367–7382`, Hosting 13 `389:7389–7413`, Airbnb 6 `389:7420–7430`), 하단 링크 3개(Privacy `389:7447`, Terms `389:7453`, Your Privacy Choices `389:7459`), 언어 버튼(`389:7476`), 통화 버튼(`389:7483`), 소셜 링크 3개(`389:7494,7500,7506`) = 총 61개 | 링크는 `<a href>`, 세 버튼과 탭은 `<button type="button">` | 확정: 대화에서 "真 href ＋ onClick" 선택 |
| 클릭/선택/열림 동작 | base 변형만 읽힘. 선택된 탭은 "Popular"(`389:7215` 글자 #222 + 지표막대 `389:7240` #222 65×3). 다른 탭의 패널 내용·언어/통화 메뉴·Show more 결과는 Figma에 없음 | 탭 클릭/화살표 = 선택 이동 + `onTabChange(id)`; 패널 내용은 `tabs[].cities` props; Show more·언어·통화 = `onClick` 콜백 호출(메뉴 없음); 링크 = href 이동 | 확정: "可切換，內容用 props" + "真 href ＋ onClick" (메뉴는 디자인에 없어 만들지 않음) |
| 키보드·포커스 범위 | Figma에 포커스 상태 없음. kit 관례(`Link.css:38`, `Tabs.css:29`)는 요소 단위 `outline` | `role="tablist"/"tab"/"tabpanel"` + roving tabindex(한 번의 Tab으로 목록 진입, ←/→로 이동), 모든 링크·버튼은 네이티브 포커스 가능, 포커스 링은 요소 단위 | 확정: 대화에서 "只加 focus 框" 선택 |
| disabled 동작 | Figma에 disabled 조합 없음 | disabled prop·시각 없음(R02: 원본 없는 상태 추가 금지). 네이티브 `disabled`는 전달하지 않음 | 확정(원본에 없음 확인) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `Tabs`(`@/components/Tabs`), `Link`(`@/components/Link`), `Button`(`@/components/Button`), `Text`(`@/components/Text`), `Icon`(`@/components/Icon`) — 전부 `pnpm ds:catalog`으로 확인, `Status: starter`(baseline `scripts/starter-catalog-baseline.json`), API supported, 리뷰 범위 "full public API and shipped states".
- 기존 props·stories에서 확인한 지원 범위:
  - `Tabs`: `variant "line"|"contained"`, `size "sm"|"md"`, `orientation`, `items TabItem[]`, `defaultTab`, `onTabChange`. `Tabs.css:47` 선택 탭 색 `var(--color-primary)`, `Tabs.css:52–57` 지표막대 `var(--color-primary)` 높이 `calc(var(--spacing)*0.5)`(2px), `Tabs.css:14` 목록 밑선 `var(--color-border)`, `Tabs.css:26` 글자 `--text-body-2`/`--font-weight-medium`(500).
  - `Link`: `variant "default"|"inline"`, `size "sm"|"md"`, `disabled`, `external`. `Link.css:9` 색 `var(--color-primary)`, `:hover` 밑줄 + `--color-primary-hover`, `line-height: var(--leading-normal)`.
  - `Button`: `variant primary|secondary|outline|tertiary`, `size l|m|s`, `hasIcon` — 전부 채움/테두리가 있는 버튼. Figma의 세 버튼(`389:7351,7476,7483`)은 배경·테두리 없는 텍스트+아이콘.
  - `Text`: `variant body(16/400/1.5)|body-sm(14/400/1.5)|title(20/500/1.25)`, `tone default|secondary`. Figma가 요구하는 22px/590, 14px/590 조합이 없다.
- 기존 원본 수정 또는 새 부품이 필요한 이유: 이 노드의 선택 탭은 #222222 + 3px 지표 + #DDDDDD 구분선이고 링크는 #222222/밑줄 없음인데, `Tabs`·`Link`의 공개 props로는 그 값에 도달할 수 없다(둘 다 선택/기본 색이 `--color-primary` = #FF385C). 복합 부품 CSS에서 하위 `.ds-*`를 덮어쓰는 것과 `style`/`className` 전달로 외관을 바꾸는 것은 금지(work-card §4, R05). 학생은 "공용 Tabs/Link 를 이 Figma에 맞게 고치기"(모든 사용처 영향 + 학생이 직접 리뷰 명령 실행 필요) 대신 **Footer 안에서 구현**을 선택했다.
- 변경할 파일 (모두 신규, 기존 파일 수정 없음):
  - `src/components/Footer/Footer.tsx`
  - `src/components/Footer/Footer.css`
  - `src/components/Footer/Footer.stories.tsx`
  - `src/components/Footer/Footer.figma.tsx` (Code Connect — G11: nodeId가 있는 부품은 이 파일이 있어야 함)
  - `src/components/Footer/index.ts`
  - 계획 파일(이 파일) 외에는 승인 전에 아무것도 쓰지 않았다. `components.baseline.json`, `scripts/starter-catalog-baseline.json`, `src/tokens/`, `.ds/` 는 건드리지 않는다.
- 승인된 변경에서 영향받는 기존 사용처: 없음 — 새 부품만 추가하고 기존 부품·토큰·설정·패키지를 수정하지 않는다.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | none — 탭 행은 이 부품의 `ds-footer__tab*` 으로 직접 구현 (학생 확정) | confirmed |
| — | — | — | — | none — 48개 텍스트 링크는 이 부품의 `ds-footer__link`/`ds-footer__city` 로 직접 구현 (학생 확정) | confirmed |
| — | — | — | — | none — Show more·언어·통화 버튼은 이 부품의 `ds-footer__more`/`ds-footer__pill` 로 직접 구현 (Figma에 배경·테두리 없는 텍스트 버튼) | confirmed |
| — | — | — | — | none — drawn inside this part from the Figma SVG (아이콘 6개, §7) | confirmed |

- Confirmed absence of nested instances and evidence: 사전 분석이 "The frame has no component group, or more than one. Do not guess from the parent frame name." 을 보고했고, 읽은 변형 파일(585줄)의 `data-name="Tab"`, `"Button"`, `"Link - Navigate to Facebook"`, `"Button - Choose a language"` 는 모두 일반 frame/layer 다 — 인스턴스 메타데이터(원본 컴포넌트/세트 이름, componentId)가 읽기 결과에 없다. 따라서 원본 이름으로 대응할 하위 Figma 인스턴스가 없고, Nested parts 행은 전부 `none`(키트 부품 import 없음)으로 확정한다. 키트 부품을 import하지 않으므로 하위 `data-testid` 검사는 대상이 없다.
- 공용 부품(Tabs·Link·Button·Text)을 쓰지 않는 이유는 §3에 근거와 함께 기록했고 학생이 대화에서 확정했다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `3341:3003` base "footer area" 1440×1100 (유일한 변형) | 변형 파일 585줄 전체 읽음 | 지속 상태: 부품 전체 | 루트 | — (이 행이 기준) | 6개 전부 표시 | `<Footer … />` → `<footer class="ds-footer" data-testid="ds-footer">` | 확정 |
| `389:7215`+`389:7240` 탭 "Popular" **선택됨** | base 읽음 | 지속 상태(선택) — 클릭/←→로 이동 | 탭 1개 | 글자 `--color-text`(#222222), 지표막대 #222222 3px(위쪽 radius 3px), 폭 65px | 없음 | `.ds-footer__tab[aria-selected="true"]` + `::after` | 확정 |
| `389:7218,7220,7222,7224,7226,7228,7230` 탭 7개 **미선택** | base 읽음 | 지속 상태(미선택) | 탭 7개 | 글자 `--color-text-secondary`(디자인 측정 #6C6C6C → 승인 역할 #717171, §6), 지표막대 없음 | 없음 | `.ds-footer__tab` | 확정 |
| 포커스 링 (Figma에 없음) | 원본 부재 확인 | `:focus-visible` (키보드) | 탭·링크·버튼 개별 요소 | `outline: var(--border-width-thick) solid var(--color-primary)`, `outline-offset: var(--border-width-thin)` | 없음 | CSS `:focus-visible` | 확정(학생이 "只加 focus 框" 선택) |

- Focus 링이 감싸는 정확한 범위와 근거: **개별 요소 단위**(탭 1개, 링크 1개, 버튼 1개). 그룹 링 없음 — Figma에 그룹 포커스 시각이 없고, kit 관례(`Link.css:38`, `Tabs.css:29`)도 요소 단위다. R02 "그룹 Focus·선택 아이콘·disabled 범위를 다른 컴포넌트에서 복사하지 않는다" 준수.
- Figma에 실제로 없는 상태·조합: hover, active/pressed, disabled, focus, 다른 7개 탭의 패널 내용, 언어/통화 메뉴·팝오버, Show more 이후 결과, 모바일/좁은 폭 레이아웃(브레이크포인트 없음), 두 번째 크기(Size 변형 없음). → 만들지 않는다.
- 미조회/실패/잘린 응답과 필요한 추가 조회: facts `.md`의 코드 블록은 kit 캐시가 잘랐고("… cut: read …-3341-3003.tsx for the rest"), 지명된 변형 파일로 585줄 전부를 읽어 보완했다. 실패/누락 읽기 없음. `Gradient 03`은 Figma가 값을 보내지 않아 토큰이 없으며(도구 출력), 이 노드의 어떤 요소에도 그라디언트가 측정되지 않았다 → 사용 없음. 추가 조회 불필요.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| A 블록 배경 `389:7203`, B Footer 배경 `389:7358` | #F7F7F7 / Fills - Vibrant (Use Plus Lighter｜Darker)/Quaternary | `fills-vibrant-use-plus-lighter-darker-quaternary` | `--color-bg` | #F7F7F7 | 일치(값·역할) | 없음 |
| 제목 `389:7209`, 탭 선택 `389:7216`, 도시명 17개, 섹션 제목 3개, 링크 27+3개, © 텍스트, 언어/통화 라벨 | #222222 / Shade 02 | `shade-02` | `--color-text` | #222222 | 일치 | 없음 |
| 탭 미선택 7개 `389:7219…7231`, 도시 유형 17개 | **#6C6C6C** (변수 아님 — 레이어 값) | **정확히 같은 primitive 없음** | `--color-text-secondary` | #717171 | **값 불일치(역할은 일치: 보조 텍스트)** | 학생 확정: Figma에 #6C6C6C 변수를 추가하지 않고 승인된 역할 `text-secondary`(#717171, Neutral 07)를 쓴다. 차이 R/G/B 5씩, 비교 페이지에서 미세 차이로 보임 — 계획에 기록 |
| 구분선 `389:7241` (1px) | #DDDDDD / Neutral 03 | `neutral-03` | `--color-border-strong` | #DDDDDD | 일치 | 없음 |
| 하단 바 위 테두리 `389:7433` | #EBEBEB / Neutral 02 | `neutral-02` | `--color-border` | #EBEBEB | 일치 | 없음 |
| 선택 탭 지표막대 `389:7240` | #222222 / Shade 02 | `shade-02` | `--color-text` | #222222 | 값 일치, 역할은 "선택 지표"(16개 역할 계약에 indicator 역할 없음) | 새 토큰을 만들지 않는다(R08: 사용처 없는 토큰·중복 토큰 금지). 같은 Figma 변수 Shade 02 에서 온 값이므로 `--color-text` 를 쓰고 역할을 여기에 기록 |
| 포커스 링 | 원본 없음 | — | `--color-primary` (+ `--border-width-thick`/`--border-width-thin`) | #FF385C, 2px, offset 1px | kit 관례 | 학생 확정(§5) |
| 아이콘 5개(chevron, globe, Facebook, Twitter, Instagram) | stroke/fill #222222 + white (§7) | — | **CSS 아님 — SVG JSX 속성** | #222222 / #FFFFFF 원본 유지 | 일치 | G10("컴포넌트 CSS 하드코딩 색")은 `.css` 파일만 검사한다. R03/§4 "SVG JSX 는 색을 보존" + "다색 아이콘 평탄화·대체 금지"에 따라 JSX 에 원본 값을 둔다 |
| privacy 아이콘 `389:7465` | **#0066FF** + white (Figma asset) | **없음** | **CSS 아님 — SVG JSX 속성** | #0066FF 원본 유지 | 값은 원본과 일치, 팔레트에 매핑 없음 | asset 고유의 색. CSS 색이 아니므로 토큰/역할이 필요 없고, 팔레트에 #0066FF 를 추가하지 않는다(R08: 승인된 출력과 무관한 변수 생성 금지). 사실로 기록 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 이 부품은 **자기 배경을 가진다** — A `389:7203` 와 B `389:7358` 이 둘 다 #F7F7F7(`--color-bg`)로 칠해져 있고, 루트 `3341:3003` 자체에는 fill이 없다. Figma 캔버스(루트 뒤) 색은 읽지 않았다. story 는 부품이 자기 배경을 칠하므로 iframe 전체가 #F7F7F7 로 보여야 하고, 검증 때 루트 computed background 와 캔버스 전체를 실제 iframe 에서 측정한다(설정값만 보고 적용 성공이라 하지 않는다, R06).
- 같은 값의 후보가 여러 개일 때 선택 근거: #FFFFFF → `surface`/`surface-raised`(이 부품은 흰 표면을 칠하는 곳이 없어 미사용, 아이콘의 white 는 SVG 속성으로 유지). #222222 → `shade-02`(불투명) 를 쓰고 `shade-02-30`(alpha 30%)은 이 노드에서 측정된 곳이 없어 쓰지 않는다. 8px radius → Figma 선언 변수 `--radius-var-sds-size-radius-200`(8px)을 쓰고 synthesized `--radius-md`(8px)는 쓰지 않는다. 12px radius → Figma 선언 `--radius-corner-medium`(12px)을 쓰고 synthesized `--radius-lg`(12px)는 쓰지 않는다.
- 신규 token의 사용처와 기존 토큰으로 처리할 수 없는 이유: **신규 토큰 없음.** 타이포는 이미 수입된 텍스트 스타일 토큰을 역할 그대로 쓴다 — 22px 제목: `--text-type-header-22pt-semibold`(22px) + `--font-weight-type-header-22pt-semibold`(590) + `--tracking-type-header-22pt-semibold`(0px); 14px 강조(도시명·탭·섹션 제목·버튼 라벨): `--text-type-body-copy-14pt-semibold`(14px) + `--font-weight-type-body-copy-14pt-semibold`(590) + `--tracking-type-body-copy-14pt-semibold`(0px); 14px 일반(도시 유형·링크·©): `--text-type-body-copy-14pt-regular`(14px) + `--font-weight-type-body-copy-14pt-regular`(400) + `--tracking-type-body-copy-14pt-regular`(0px). 글꼴 패밀리는 학생 결정대로 kit 기본 `--font-sans`(system-ui) — `--font-type-*`("SF Pro"…)는 쓰지 않는다.
  - **기록된 편차 1 — line-height**: 디자인은 14px에 18px(Small/Subheadline), 22px에 26px(xxLarge/Headline). 이 두 값은 수입 시 `--radius-small-subheadline`(18px)·`--radius-xxlarge-headline`(26px) 으로 **radius 역할**로 들어와 역할이 다르다(§3/R01 역할 대조). 학생 확정: kit 관례 `--leading-tight`(1.25) 사용 → 14px=17.5px(−0.5px), 22px=27.5px(+1.5px).
  - **기록된 편차 2 — letter-spacing**: 레이어는 `tracking -0.1504px`(본문)·`-0.6978px`(제목) 이지만 수입된 텍스트 스타일 토큰은 `--tracking-type-*: 0px`(Figma 텍스트 스타일 자체도 letterSpacing 0). 리터럴 금지·근사 금지 때문에 토큰 값 0px 을 쓴다(차이 ≤0.7px).
  - **기록된 편차 3 — 지표막대 위쪽 radius 3px**: 값이 3px 인 radius 토큰이 없고(가장 작은 것은 `--radius-sm` 4px) 근사·리터럴이 금지라 **radius 없이** 구현한다(3px 높이 막대라 시각 차이 미미).
  - **기록된 편차 4 — 고정 폭**: Figma의 `w-[1416px]`, `grid-cols-[229.33px …]`, `grid-cols-[103.33px×12]`, `h-[359px]/[237px]/[156px]/[582px]/[272px]/[452px]/[200px]` 은 1440 프레임 기준 계산값이다. 부품은 유동적으로 구현한다: 도시 grid `repeat(6, 1fr)`(열 간격 8px, 행 간격 24px), 섹션 grid `repeat(3, 1fr)`(간격 16px — 12열×4칸 스팬과 동일), 높이는 내용이 결정(탭 행 40px = 11+18+11, 도시 셀 36px = 18+18 만 구조적 값으로 유지). 브레이크포인트는 원본에 없어 추가하지 않는다.
  - Figma의 음수 margin 풀블리드 트릭(`389:7213` left −18px/px 18px/w 1452, `389:7215` left −16px)은 탭 행과 구분선을 컨테이너 폭에 맞추려는 장치이므로, 탭 목록과 구분선을 블록 내용 폭 100% 로 그린다(탭 안쪽 여백 16px 유지 → 지표막대 폭 = 탭 텍스트 폭, "Popular"에서 65px 와 일치).
- 토큰 생성 경로·검증 계획: 토큰 입력 변경 없음(색 수입·토큰 계획 적용 이미 완료). CSS 는 semantic/layout 토큰만 참조 → `pnpm ds:guard`(G1 primitive 직접 참조, G10 CSS 하드코딩 색, G13 미정의 토큰)로 검증하고, 실제 computed style 을 원본 값과 대조한다.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| chevron / `389:7354`(Show more 안 `Container`) | `http://localhost:3845/assets/45fe5ba5fa20a1a8f8fe20bfd85d148df3dad79d.svg` | 12×12 · `fill="none"` `stroke="#222222"` · 회전 없음 | base(Show more 버튼) | 없음(변형이 하나뿐) | 확인(curl 로 fill/stroke 조회) |
| privacy choices / `389:7465` | `http://localhost:3845/assets/b4462f35ea53f90f9eca0d0f83d162a50f5d979e.svg` | 26×12 · `fill="#0066FF"`, `fill="white"`, `stroke="#0066FF"`, `stroke="white"`, `fill="none"` (다색) · 회전 없음 | base("Your Privacy Choices" 뒤) | 다른 법적 링크(Privacy, Terms)에는 없음 | 확인 |
| globe / `389:7479` | `http://localhost:3845/assets/81292f4d304d0879bcbf06d906d50abf8d7a4652.svg` | 16×16 · `fill="#222222"`, `fill="white"`, `fill="none"` (다색) · 회전 없음 | base(언어 버튼) | 통화 버튼에는 없음 | 확인 |
| Facebook / `389:7497` | `http://localhost:3845/assets/38878b7c742497cf8b0689ee9674172ed1d28a43.svg` | 16×16 · `fill="#222222"`, `fill="white"`, `fill="none"` · 회전 없음 | base(`socialLinks` 에 facebook 이 있을 때) | 그 외 | 확인 |
| Twitter / `389:7503` | `http://localhost:3845/assets/dec56b4bd9ded0a5644e4c1927f348ae4d409451.svg` | 16×16 · `fill="#222222"`, `fill="white"`, `fill="none"` · 회전 없음 | base(`socialLinks` 에 twitter 가 있을 때) | 그 외 | 확인 |
| Instagram / `389:7509` | `http://localhost:3845/assets/2bbd9a1b7ba22359327eebf03fa90e9012bfd494.svg` | 16×16 · `fill="#222222"`, `fill="white"`, `fill="none"` · 회전 없음 | base(`socialLinks` 에 instagram 이 있을 때) | 그 외 | 확인 |

- 구현 방식: 6개 모두 **인라인 SVG JSX**로 경로를 원본 그대로 복사(기하·크기·색·stroke·회전 보존, R03). `currentColor` 는 쓰지 않는다 — 5개가 다색(#222222+white)이고 privacy 는 #0066FF+white 라 단색 승격 조건(승인된 단색만)에 해당하지 않는다. `img src` 문자열·placeholder·다른 SVG 대체·임의 화살표 없음. `my-assets/icons/` 는 비어 있어(README만) 학생 icon 원본과 충돌 없음 — 이 아이콘들은 Figma asset 이다.
- 노출 조건: chevron = Show more 버튼이 렌더될 때(`onShowMore` 있음). privacy = `legalLinks[i].privacyIcon === true`. globe = 언어 버튼이 렌더될 때. 소셜 3개 = `socialLinks` 배열의 `network` 값에 따라 해당 asset.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `heading?: string` | `389:7209` "Inspiration for future getaways" | 기본값 없음(생략 시 제목 미렌더) | `<h2 class="ds-footer__heading">` 로 표시 | 포커스 불가 | 확정(base 문구와 동일) |
| `tabs?: FooterTab[]` (`{id,label,cities}`) | Tab List `389:7214` 8개 | `[]` (빈 배열이면 탭 영역 미렌더) | 탭 행 + 선택된 탭의 `cities` 로 패널 렌더 | `role="tablist"/"tab"`, `aria-selected`, `aria-controls`, roving tabindex | 확정 |
| `defaultTab?: string` | base 의 선택 탭 = "Popular" | 생략 시 `tabs[0].id` | 초기 선택 탭 결정(비제어) | ←/→ 로 이동 시 선택 변경 | 확정 |
| `onTabChange?: (id: string) => void` | 학생 결정(전환되는 탭) | 없음 | 탭 클릭 또는 화살표 선택 시 해당 `id` 로 호출 | 화살표 키로 이동하면 호출, disabled 없음 | 확정(kit `Tabs` 와 같은 이름 — 네이티브 `onChange` 와 충돌 회피) |
| `showMoreLabel?: string` | `389:7353` "Show more" | `"Show more"` | 버튼 라벨 | — | 확정 |
| `onShowMore?: () => void` | `389:7351` Button | 없음 | **있을 때만** 버튼 렌더, 클릭 시 호출 (결과 없는 버튼 금지) | `<button type="button">`, Tab 포커스, disabled 없음 | 확정 |
| `sections?: FooterSection[]` (`{heading,links}`) | `389:7363`(Support 8)·`389:7385`(Hosting 13)·`389:7416`(Airbnb 6) | `[]` | 섹션 수만큼 3열 grid 셀 렌더(제목 + 링크 목록) | 링크는 네이티브 `<a>` | 확정 |
| `copyright?: string` | `389:7439` "© 2026 Airbnb, Inc." | 없음 | 일반 텍스트(링크 아님) | 포커스 불가 | 확정 |
| `legalLinks?: FooterLegalLink[]` (`{label,href,privacyIcon?}`) | `389:7447,389:7453,389:7459` | `[]` | `<a href>` 렌더, 사이에 "·" 구분자(`aria-hidden`), `privacyIcon` 이 true 인 항목 뒤에 26×12 아이콘 | 네이티브 `<a>`, Tab 포커스 | 확정 |
| `languageLabel?: string` | `389:7481` "English (US)" | 없음 | `onLanguageClick` 이 있을 때만 버튼 렌더(globe 16×16 + 라벨) | `<button type="button">` | 확정 |
| `onLanguageClick?: () => void` | `389:7476` Button - Choose a language | 없음 | 클릭 시 호출. 메뉴 없음(Figma에 열린 상태가 없음) | Tab 포커스, disabled 없음 | 확정 |
| `currencySymbol?: string`, `currencyCode?: string` | `389:7487` "¥", `389:7489` "JPY" | 없음 | `onCurrencyClick` 이 있을 때만 버튼 렌더(기호 + 코드, 간격 8px) | `<button type="button">` | 확정 |
| `onCurrencyClick?: () => void` | `389:7483` Button - Choose a currency | 없음 | 클릭 시 호출. 메뉴 없음 | Tab 포커스 | 확정 |
| `socialLinks?: FooterSocialLink[]` (`{network:"facebook"｜"twitter"｜"instagram", href, label?}`) | `389:7494,7500,7506` | `[]` | `network` 에 맞는 Figma SVG 로 `<a href>` 16×16 렌더 | 네이티브 `<a>`, Tab 포커스 | 확정 |
| (social 접근 이름) | 레이어 이름 "Link - Navigate to Facebook/Twitter/Instagram" | `label` 생략 시 `Navigate to Facebook` 등 | `aria-label` 로 노출 | 스크린리더가 이름 읽음 | 확정(Figma 레이어 이름에서 옴) |
| `className?: string` | kit 관례(문서화된 layout className) | 없음 | 루트에만 적용(배치용). 하위 `.ds-*` 나 kit 부품 덮어쓰기 없음 | — | 확정 |

- 네이티브 속성 스프레드 없음: 이 부품은 위 props 만 공개한다(임의 native 전달은 계약에 없는 동작을 만들 수 있어 넣지 않았다). 루트는 `<footer>`, `data-testid="ds-footer"`.
- 데이터 props 의 기본값은 kit 관례를 따른다(`Tabs.items = []`): 배열은 `[]`, 문자열은 생략 가능 → 생략하면 해당 영역을 렌더하지 않는다. **Figma 문구는 부품에 기본값으로 굽지 않고 story 가 전달한다**(데모 데이터를 부품에 넣지 않기 위함).
- CSS 클래스(전부 이 부품 전용, kit 관례 `ds-<name>`/`ds-<name>__*`): `ds-footer`, `ds-footer__inspiration`, `ds-footer__heading`, `ds-footer__tabs`, `ds-footer__tablist`, `ds-footer__tab`, `ds-footer__panel`, `ds-footer__cities`, `ds-footer__city`, `ds-footer__city-name`, `ds-footer__city-type`, `ds-footer__more`, `ds-footer__more-icon`, `ds-footer__main`, `ds-footer__inner`, `ds-footer__columns`, `ds-footer__section`, `ds-footer__section-heading`, `ds-footer__list`, `ds-footer__link`, `ds-footer__bar`, `ds-footer__legal`, `ds-footer__legal-sep`, `ds-footer__privacy-icon`, `ds-footer__actions`, `ds-footer__pill`, `ds-footer__pill-icon`, `ds-footer__social`, `ds-footer__social-link`. 간격·크기는 `--spacing-var-sds-size-space-{100,200,400,600,800,1200}`(4/8/16/24/32/48px) 과 `calc(var(--spacing) * N)`(0.75=3px, 2.75=11px, 3=12px, 4=16px, 5=20px, 6.5=26px, 7.5=30px, 10=40px, 20=80px) 만 사용 — 리터럴 없음.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 개수·이름. 사전 분석: "The frame has no component group, or more than one. Do not guess from the parent frame name." 루트에 A·B 두 블록이 있음 | (a) 하나의 `Footer` = 두 블록 모두 / (b) `GetawayTabs`+`Footer` 두 부품 / (c) B 만 | "Footer（一個 part）" (chosen in chat) | closed |
| Q-02 | 탭 전환 여부. base 에 "Popular" 선택 상태만 있고 다른 탭의 패널 내용은 Figma에 없음 | (a) 전환 가능 + 내용은 props(지표막대 폭은 선택된 탭의 텍스트 폭) / (b) Popular 고정 정적 | "可切換，內容用 props" (chosen in chat) | closed |
| Q-03 | 보조 텍스트 #6C6C6C 에 정확히 맞는 primitive 가 없음(R01 근사색 금지) | (a) 승인된 역할 `text-secondary` #717171 사용(차이 기록) / (b) Figma 에 #6C6C6C 변수 추가 후 재수입 + 토큰 계획 revision 2 | "用 text-secondary #717171" (chosen in chat) | closed |
| Q-04 | 글꼴. 레이어는 Akatab(Medium/Regular), 수입된 텍스트 스타일은 "SF Pro", `my-assets/typo/` 는 비어 있음 | (a) kit 기본 `--font-sans` 유지(글꼴 계획 불필요) / (b) Akatab 파일을 넣고 타이포 계획 | "用 kit 預設字型" (chosen in chat) | closed |
| Q-05 | 탭 행을 kit `Tabs` 로 재사용할지. `Tabs.css` 선택색 = `--color-primary`(#FF385C), 지표 2px, 목록 밑선 `--color-border`(#EBEBEB) ≠ Figma(#222222/3px/#DDDDDD), 공개 props 로 변경 불가 | (a) Footer 안에서 구현 / (b) kit Tabs 그대로(색 다름) / (c) 공용 Tabs 수정(모든 사용처 영향 + 학생 리뷰 명령 필요) | "在 Footer 里自己實作" (chosen in chat) | closed |
| Q-06 | 48개 텍스트 링크를 kit `Link` 로 재사용할지. `Link.css` 색 = `--color-primary`, hover 밑줄 ≠ Figma #222222/밑줄 없음 | (a) Footer 안에서 구현 / (b) kit Link 그대로(빨강) / (c) 공용 Link 수정(모든 사용처 영향 + 학생 리뷰 명령 필요) | "在 Footer 里自己實作" (chosen in chat) | closed |
| Q-07 | line-height 18px/26px 에 역할이 맞는 토큰이 없음(수입 시 radius 로 분류됨) | (a) `--leading-tight` 1.25(17.5px/27.5px, kit 관례·역할 정확) / (b) radius 이름 토큰 사용(값 정확·역할 불일치, 검사 차단 가능) | "用 --leading-tight" (chosen in chat) | closed |
| Q-08 | hover/focus 시각. Figma 에 hover·focus 상태가 없음(R02 원본 없는 시각 상태 추가 금지) | (a) `:focus-visible` 링만(2px `--color-primary`, kit 관례), hover 시각 없음 / (b) focus 링 + hover 피드백(미선택 탭 → `--color-text`, 링크 밑줄) | "只加 focus 框" (chosen in chat) | closed |
| Q-09 | 클릭 가능 요소의 동작 계약(링크 href, 세 버튼, 메뉴 유무) | (a) 링크 = props 의 href 로 실제 `<a>`, Show more·언어·통화 = `onClick` 콜백, 메뉴 없음 / (b) 외관만 / (c) 언어·통화 실제 메뉴(Figma 에 열린 상태 필요 → 별도 계획) | "真 href ＋ onClick" (chosen in chat) | closed |
| Q-10 | icon 6개 원본 취득 방법 | (a) Figma 데스크톱이 열려 있는 동안 `http://localhost:3845/assets/*.svg` 에서 curl 로 읽어 경로 복사 / (b) 학생이 `my-assets/icons/` 에 SVG export | "我再用 curl 抓一次" (chosen in chat) — 실행 완료(§7) | closed |

답을 받으면 사실·상태·토큰·API 표도 함께 갱신한다. 모든 필요한 질문이 해결된 경우에만 `open_questions: 0`을 기록한다. 사용자의 새 수정이 기존 승인 내용을 바꾸면 revision을 올리고 재검토 상태로 바꾼다.
→ 10개 질문 전부 대화에서 답변받았고 §2·§5·§6·§7·§8 표에 반영했다. `open_questions: 0`, `facts_complete: true`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 루트 computed `background-color` = rgb(247,247,247)(`--color-bg`), A·B 두 블록 모두. iframe 전체가 #F7F7F7, 1440 폭에서 블록 안쪽 여백 48px | 실제 iframe 렌더 + computed style 측정(설정값만 보지 않음) | 측정값 기록 |
| 모든 상태·크기 | 선택 탭 #222222 + 지표막대 3px(#222222, 폭=탭 텍스트 폭, "Popular"에서 ≈65px) / 미선택 탭 #717171 / 구분선 1px #DDDDDD / 하단 바 border-top 1px #EBEBEB / 제목 22px·590 / 본문 14px·590 또는 400 / 도시 grid 6열(열 8px, 행 24px) / 섹션 3열(간격 16px) / pill 높이 30px·radius 12px / 탭 높이 40px·radius 8px·안쪽 여백 16px | 원본(facts 값) 대조 + computed style, 실제 포인터 hover/클릭(Playwright) | 대조 표 + 측정값 |
| 아이콘과 노출 조건 | 6개 asset 의 기하·크기(12, 26×12, 16×16×4)·색(#222222/white, privacy 는 #0066FF/white)이 원본과 같고, 인라인 SVG(외부 `img src` 문자열 없음) | 원본 SVG 와 DOM 대조, 스크린샷 | DOM/스크린샷 기록 |
| 클릭·입력·선택 등 기능 | 탭 클릭 → `aria-selected` 이동 + `onTabChange(id)` 호출 / Show more 클릭 → `onShowMore` / 언어 클릭 → `onLanguageClick` / 통화 클릭 → `onCurrencyClick` / 48개 링크와 3개 소셜 링크에 실제 `href` 존재 | Storybook `play` + `fn()` + `userEvent.click` + 호출 단정 | play 통과 기록 |
| disabled / Tab / Focus | disabled 조합 없음(원본 부재). Tab 순서: 탭 목록은 한 번에 진입(roving) → ←/→ 로 선택 이동 시 `onTabChange` 호출 → Show more → 도시 링크 → 섹션 링크 → 법적 링크 → 언어 → 통화 → 소셜. 포커스 링은 요소 단위 2px `--color-primary` | 실제 키보드(Playwright Tab/화살표) + `play` | Tab 순서·호출 기록 |
| Nested parts identity | 대상 없음 — 승인된 Nested parts 가 전부 `none`(§4), 키트 부품 import 없음 | 하위 `data-testid` 기대값 없음 | 해당 없음 기록 |
| Nested part → composite callback | 대상 없음(하위 키트 부품 없음) | 해당 없음 | 해당 없음 기록 |
| 공통 규칙 및 기존 사용처 | 기존 부품·토큰·설정을 수정하지 않았으므로 회귀 없음. CSS 는 semantic/layout 토큰만 참조(primitive·리터럴·근사색 없음) | `pnpm typecheck`, `pnpm ds:guard`(G1·G10·G13 포함), `pnpm ai:check Footer`, `pnpm ai:verify Footer` | 명령 출력 |

필수 명령: `pnpm ai:check Footer`, `pnpm ai:verify Footer`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.
story 파일은 `tags: ['autodocs']` 와 `play` 를 포함한다(G12). 예정 story: `Default`(base 전체 — Figma 문구 그대로: 탭 8개, 도시 17개 + Show more, 섹션 3개 27링크, © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices, English (US), ¥ JPY, 소셜 3개), `TabSwitch`(play: Beach 클릭 → 선택 이동 + `onTabChange('beach')`, ←/→ 이동), `Actions`(play: Show more·언어·통화 클릭 → 각 `fn()` 호출), `KeyboardFocus`(play: Tab 순서·roving tabindex·포커스 링). Figma 에 없는 상태(hover·disabled·빈 상태)의 정적 story 는 만들지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 하나의 부품 `Footer` / Q-02 탭 전환 + 내용은 props, 지표막대는 선택 탭의 텍스트 폭 / Q-03 보조 텍스트는 `--color-text-secondary` #717171(#6C6C6C 아님, 편차 기록) / Q-04 글꼴은 kit 기본 `--font-sans`(타이포 계획 없음) / Q-05 탭 행은 Footer 내부 구현(공용 `Tabs` 미수정) / Q-06 링크는 Footer 내부 구현(공용 `Link` 미수정) / Q-07 line-height 는 `--leading-tight`(편차 기록) / Q-08 hover 시각 없음, `:focus-visible` 링만 / Q-09 링크는 실제 href, 세 버튼은 onClick 콜백, 메뉴 없음 / Q-10 아이콘은 Figma asset curl 로 경로 복사. 기록된 편차 4건(line-height, letter-spacing, 지표막대 radius 3px, 고정 폭 → 유동 grid)은 §6 에 근거와 함께 적었다.
- 승인한 revision: (대기 중 — 학생이 "Approve revision 1" 을 고른 뒤에만 AI 가 `status: approved` 한 줄을 쓴다)
- 구현 전에 남은 조건: 없음(`facts_complete: true`, `open_questions: 0`, Nested parts 전부 confirmed, 미확정 셀 없음, 읽지 못한 변형 없음). 승인 후 구현 → `pnpm ai:check Footer` → `pnpm ai:verify Footer` → `pnpm typecheck` → `pnpm ds:guard` → 시각 대조 → `READY_FOR_REVIEW`(학생의 실제 화면 검수 대기).

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision N" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision N"을 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
