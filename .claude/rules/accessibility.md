# Accessibility

WCAG 2.1 AA 기준. Lighthouse A11y ≥ 95. 한국어 사용자 환경도 함께 고려.

## 구조·시맨틱

- 페이지당 `<h1>` 은 **하나**. 이후 `h2 → h3` 순서를 건너뛰지 않는다.
  홈의 `<h1>` 은 제품 소개 히어로에 있고, 그 앞의 정체성 인트로 문장은 `<p>` 다 — 제품명이 든 제목이 페이지 제목으로 남는다.
- 랜드마크 사용: `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`. 한 페이지에 `<nav>` 가 둘이면 `aria-label` 을 서로 다르게 준다(홈: 인트로 메뉴와 TopBar).
- 버튼은 `<button>`, 이동은 `<a>`/`<Link>`. `div onClick` 으로 상호작용 구현 금지.
- 리스트는 `<ul>`/`<ol>`. 시각적 리스트를 `div` 로 만들지 않는다.

## 키보드

- 모든 인터랙티브 요소는 Tab으로 접근, Enter/Space 로 활성화 가능해야 한다.
- 포커스 순서가 시각적 순서와 일치해야 한다.
- 포커스 링은 절대 제거하지 않는다. 재디자인은 `:focus-visible` 에 커스텀 스타일 적용. 사진 위에서는 흰 링을 쓴다(`.on-photo`) — 브랜드 레드 링은 사진에 묻힌다.
- **예외 — 자체 포커스 신호를 가진 underline-style 입력**: `border-b border-hair → focus:border-brand` 처럼 보더 색 변경이 명확한 포커스 인디케이터인 경우, 전역 outline 링은 시각 부조화를 일으킨다. `input:focus-visible, textarea:focus-visible { outline: none }` 로 outline 만 제거하고 보더 색 변경에 포커스 신호 역할을 위임 (WCAG 충족). 버튼·링크 등 다른 요소의 전역 outline 은 유지.
- 모달/드로어는 포커스 트랩 + ESC 로 닫기 + 열기 전 포커스 위치 복원. (구현 패턴은 `code-style.md` 의 Modal/Dialog 패턴 참조.)

## 스크린리더

- 아이콘 전용 버튼: `aria-label` 필수. 예: `<button aria-label="메뉴 열기">`.
- 장식 이미지: `alt=""`. 의미 있는 이미지: 내용을 기술하는 `alt`.
- 동적 상태 변화는 `aria-live="polite"` (중요도 낮음) / `"assertive"` (오류).
- `role` 은 시맨틱 태그로 충분하지 않을 때만. 남용하면 오히려 해롭다.
- `aria-labelledby` / `aria-controls` / `aria-describedby` 는 **실제로 그 id 를 가진 요소가 DOM 에 존재해야** 작동한다. 탭 패턴에서 패널이 `aria-labelledby={`tab-${id}`}` 를 쓰면, 각 탭 버튼에 동일한 `id` 를 반드시 부여 (예: `FeatureTabs` — 비활성 패널도 `hidden` 으로 DOM 에 남겨 관계를 유지한다).
- 시각적 강조 용도의 `<em>` / `<strong>` 을 레이아웃/색상 목적으로 쓰지 않는다. 스크린리더가 강세로 읽어 의미가 왜곡된다. 색만 바꾸려면 `<span>` + 유틸리티 클래스.

## 색·대비

- 본문 텍스트 대비 ≥ 4.5:1, 큰 텍스트(18px bold / 24px) ≥ 3:1.
- UI 컴포넌트·포커스 링 ≥ 3:1.
- 사진 위 글자는 평균 밝기가 아니라 **글자 뒤에서 가장 밝은 자리**(상위 2%)로 잰다. 창 크기마다 글자 뒤에 오는 부분이 다르므로 세로·가로 휴대폰, 낮은 노트북, 넓은 화면에서 각각 재고, 사진이 움직이면 움직이기 전과 뒤를 모두 잰다. Lighthouse·axe 는 사진 위 글자의 대비를 판정하지 못한다.
- 정보 전달을 색에만 의존하지 않는다. 아이콘·텍스트 보조 필수.

## 폼

- 모든 `<input>` 에 연결된 `<label>`. `aria-label` 은 레이아웃상 불가피할 때만.
- 오류 메시지는 필드 근처 + `aria-describedby` 연결 + `aria-invalid="true"`.
- 자동완성 힌트 (`autocomplete="email"`, `"current-password"` 등) 적극 사용.

## 모션

- `prefers-reduced-motion: reduce` 미디어쿼리 존중. 패럴랙스/큰 translate 애니메이션 제거.
- 3Hz 이상 점멸 금지 (발작 트리거).
- 저절로 시작하는 움직임은 5초 안에 멈춘다. 더 길거나 되풀이되면 정지 버튼이 있어야 한다 (WCAG 2.2.2).

## 언어

- `<html lang="ko">` 반드시 — 사이트는 한국어 전용이다 (i18n.md).
- 혼용 구간은 `<span lang="en">...</span>` 으로 표시. 스크린리더 발음 개선.

## 한국어 특화

- `word-break: keep-all` + `overflow-wrap: anywhere` 를 본문 기본값으로.
- 폰트 크기는 최소 14px. 조사·어미가 많아 영어보다 조밀하게 보이므로 여백을 넉넉히.

## Skip Link

첫 번째 포커스 가능한 요소로 "본문 바로가기" 링크 제공. 기본은 화면 밖, 포커스 시 노출. 홈에서는 정체성 인트로를 지나 제품 소개로 간다 — `main` 의 `scroll-mt` 가 TopBar 높이만큼 비워 두지 않으면 도착한 자리가 헤더에 가려진다.

## 테스트

- 키보드만으로 주요 플로우 완주 가능?
- NVDA(Windows) 또는 VoiceOver 로 헤딩/랜드마크 탐색이 자연스러운가?
- axe DevTools 경고 0건?
- 150% 줌에서 레이아웃이 깨지지 않는가?

## 체크리스트 (PR 전)

- [ ] `<h1>` 은 하나, 헤딩 순서가 선형
- [ ] 모든 인터랙티브 요소가 Tab 순회 가능
- [ ] 아이콘 버튼에 `aria-label`
- [ ] 이미지 `alt` 작성 완료
- [ ] 대비 4.5:1 이상
- [ ] `prefers-reduced-motion` 대응
- [ ] Lighthouse A11y ≥ 95

## 탭 · 메뉴 탐색

- 기능 상세의 탭(`FeatureTabs`): `role="tablist"` / `tab` / `tabpanel`, 모바일 가로 배치에서는 좌우 방향키, 데스크톱 세로 배치에서는 위아래 방향키로 이동한다. 실제 방향과 `aria-orientation`을 맞추고 선택 탭에 `aria-selected`를 지정한다. 탭 버튼의 접근 가능한 이름은 보이는 제목·설명 내용에서 그대로 나오게 두고 `aria-label` 로 제목만 남기지 않는다 — 데스크톱에서는 설명까지 보이므로 보이는 글자가 이름에 포함되지 않으면 WCAG 2.5.3(Label in Name) 위반이다. 이를 잡는 axe 규칙 `label-content-name-mismatch` 는 experimental 태그라 기본 axe 실행에는 빠지고 Lighthouse 에서는 가중치 0으로만 보고되므로, 점수가 100이어도 데스크톱 폭에서 따로 확인한다.
- 상단 내비(`TopBarNav`)와 투어 메뉴: 현재 항목에 `aria-current="page"`(내비) 또는 선택 상태 표시. 가로 메뉴는 페이지 진입·폭 변경·키보드 포커스 시 해당 항목 전체가 보이게 한다. 옆으로 이동할 수 있을 때 번역된 label 의 방향 버튼을 제공하고, 버튼이 항목을 가리지 않게 한다.
- 기능 레일의 카드 링크는 Tab 으로 모두 접근할 수 있어야 한다. 이전/다음 버튼은 `aria-controls` 로 실제 레일을 가리키고 양 끝의 상태를 disabled 로 표현한다. 수동 스크롤 구현 원칙은 `code-style.md` 를 따른다.
- 스냅샷 iframe 에는 화면 이름이 든 `title` 을 준다. 모바일 목록↔미리보기 전환에서는 새로 보이는 내용이나 선택 메뉴로 포커스를 옮기며, 원본을 여는 새 탭 링크를 유지한다.
- 제품 이미지의 원본 링크는 어떤 화면을 새 탭에서 여는지 접근 가능한 이름에 포함한다. 이미지 자체의 alt 는 화면 내용 설명으로 유지한다.

## 자동 재생 콘텐츠

현재 기능 레일은 수동 탐색이며 자동 재생하지 않는다. 자동 재생을 별도로 도입한다면:

- 자동 재생은 hover / focus-within 에서 정지하고, `prefers-reduced-motion: reduce` 면 시작하지 않는다 (WCAG 2.2.2). 항목이 1개면 컨트롤을 렌더하지 않는다.
- 전환되는 문구 블록은 `aria-live="polite"` + `aria-atomic`. 키보드 방향키는 컴포넌트 루트의 `onKeyDown` — `window` 리스너로 페이지 전체를 가로채지 않는다.
- 컨트롤에는 `aria-label`(이전/다음, "{n}번 항목으로 이동"), 활성 표시는 `aria-current`. 페이지 h1 은 하나로 유지한다.
- 브랜드 레드 텍스트는 흰 배경 대비 4.6:1 — 본문 크기(4.5:1 기준)에서는 경계값이라 강조 구절은 큰 글자에서 쓰는 편이 안전하다.
