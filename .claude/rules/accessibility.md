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
- 포커스 링은 절대 제거하지 않는다. 재디자인은 `:focus-visible` 에 커스텀 스타일 적용. 검정 바탕이나 사진 위에서는 섹션에 `.on-photo` 를 붙여 흰 링을 쓴다 — 브랜드 레드 링은 묻힌다. `overflow-hidden` 상자 안의 요소는 링을 안쪽에 그린다(`-outline-offset-2`).
- **예외 — 자체 포커스 신호를 가진 underline-style 입력**: `border-b border-hair → focus:border-brand` 처럼 보더 색 변경이 명확한 포커스 인디케이터인 경우, 전역 outline 링은 시각 부조화를 일으킨다. `input:focus-visible, textarea:focus-visible { outline: none }` 로 outline 만 제거하고 보더 색 변경에 포커스 신호 역할을 위임 (WCAG 충족). 버튼·링크 등 다른 요소의 전역 outline 은 유지.
- 모달/드로어는 포커스 트랩 + ESC 로 닫기 + 열기 전 포커스 위치 복원. (구현 패턴은 `code-style.md` 의 Modal/Dialog 패턴 참조.)

## 스크린리더

- 아이콘 전용 버튼: `aria-label` 필수. 예: `<button aria-label="메뉴 열기">`.
- 장식 이미지: `alt=""`. 의미 있는 이미지: 내용을 기술하는 `alt`.
- 동적 상태 변화는 `aria-live="polite"` (중요도 낮음) / `"assertive"` (오류).
- `role` 은 시맨틱 태그로 충분하지 않을 때만. 남용하면 오히려 해롭다.
- `aria-labelledby` / `aria-controls` / `aria-describedby` 는 **실제로 그 id 를 가진 요소가 DOM 에 존재해야** 작동한다. 탭 패턴에서 패널이 `aria-labelledby={`tab-${id}`}` 를 쓰면, 각 탭 버튼에 동일한 `id` 를 반드시 부여 (예: `DocumentTabs` — 비활성 패널도 `hidden` 으로 DOM 에 남겨 관계를 유지한다).
- 시각적 강조 용도의 `<em>` / `<strong>` 을 레이아웃/색상 목적으로 쓰지 않는다. 스크린리더가 강세로 읽어 의미가 왜곡된다. 색만 바꾸려면 `<span>` + 유틸리티 클래스.

## 색·대비

- 본문 텍스트 대비 ≥ 4.5:1, 큰 텍스트(18px bold / 24px) ≥ 3:1.
- UI 컴포넌트·포커스 링 ≥ 3:1.
- 브랜드 레드 글자는 흰 배경에서 4.6:1, `g50` 위에서는 4.1:1, 검정 위에서는 4.6:1 이다. 본문 크기라면 흰 배경에서만 쓰고, `g50` 섹션의 작은 제목은 `copy` 색으로 둔다.
- 사진 위 글자는 평균 밝기가 아니라 **글자 뒤에서 가장 밝은 자리**(상위 2%)로 잰다. 창 크기마다 글자 뒤에 오는 부분이 다르므로 세로·가로 휴대폰, 낮은 노트북, 넓은 화면에서 각각 재고, 사진이 움직이면 움직이기 전과 뒤를 모두 잰다. Lighthouse·axe 는 사진 위 글자의 대비를 판정하지 못한다.
- 정보 전달을 색에만 의존하지 않는다. 아이콘·텍스트 보조 필수.

## 폼

- 모든 `<input>` 에 연결된 `<label>`. `aria-label` 은 레이아웃상 불가피할 때만.
- 오류 메시지는 필드 근처 + `aria-describedby` 연결 + `aria-invalid="true"`.
- 자동완성 힌트 (`autocomplete="email"`, `"current-password"` 등) 적극 사용.
- 제출 결과가 오면 **바뀐 곳으로 포커스를 옮긴다**: 검증 오류면 첫 오류 필드, 접수 실패면 안내 문구(`role="alert"`, `tabIndex={-1}`), 접수 완료면 완료 제목. 오류는 색만으로 알리지 않고 아이콘과 문장을 함께 둔다.
- 하나를 고르는 칩은 네이티브 라디오 위에 그린다 — `role="radiogroup"` + `aria-labelledby` 로 묶고, 숨긴 입력(`sr-only`)의 포커스를 보이는 칩·체크 상자에 링으로 표시한다 (전역 규칙이 입력의 outline 을 지우므로 링을 직접 준다).
- 선택 항목은 레이블 옆에 "(선택)" 으로 적는다. 괄호 없이 "선택" 만 붙이면 스크린리더가 "연락처 선택" 처럼 다른 뜻으로 읽는다.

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

- 완결 문서 탭(`DocumentTabs`): `role="tablist"` / `tab` / `tabpanel`. 탭은 Tab 순서에 하나만 두고(roving `tabIndex`), 세로 배치에서는 위아래, 가로 배치에서는 좌우 방향키와 Home·End 로 옮긴다. 실제 배치 방향과 `aria-orientation` 을 맞춘다.
- 탭 버튼의 이름은 보이는 제목·설명에서 그대로 나오게 둔다. `aria-label` 로 일부만 남기면 WCAG 2.5.3(Label in Name) 위반이다. 이를 잡는 axe 규칙 `label-content-name-mismatch` 는 기본 실행에 빠지므로 따로 켜서 데스크톱 폭에서 확인한다.
- 접힌 문서를 다시 접으면 읽던 자리가 사라지므로 탭 위치로 되돌린다. 펼침 버튼에는 `aria-expanded`.
- 현재 위치: 상단 메뉴는 `aria-current="page"`(`NavLink`), 투어의 묶음·화면 버튼은 `aria-current="true"`, PC/휴대폰 전환은 `aria-pressed`.
- 핵심 기능 목록(`CoreFeatureList`)의 미리보기는 포인터뿐 아니라 키보드 포커스에도 바뀐다. 목록의 링크만으로 같은 곳에 갈 수 있어야 하고, 미리보기는 거드는 그림이다.
- 투어: 휴대폰은 기본 `<select>` 로 고른다 — 화면이 40개가 넘어도 시스템 목록이 찾기 쉽다. 화면이 바뀌면 제목 영역을 `aria-live="polite"` 로 알리고, iframe 에는 화면 이름이 든 `title` 을 준다. 새 탭에서 여는 링크를 늘 둔다.
- 옆으로 밀어야 보이는 영역은 `tabIndex={0}` 과 이름이 있는 `role="region"` 으로 만들어 키보드로도 움직이게 한다.
- 같은 문구의 링크가 여러 개면(「이 화면 열어 보기」) 앞에 `sr-only` 로 대상 이름을 붙인다.

## 자동 재생 콘텐츠

지금은 자동 재생이 없다. 도입한다면:

- hover / focus-within 에서 정지하고, `prefers-reduced-motion: reduce` 면 시작하지 않는다 (WCAG 2.2.2). 항목이 1개면 컨트롤을 렌더하지 않는다.
- 전환되는 문구 블록은 `aria-live="polite"` + `aria-atomic`. 키보드 방향키는 컴포넌트 루트의 `onKeyDown` — `window` 리스너로 페이지 전체를 가로채지 않는다.
- 컨트롤에는 `aria-label`(이전/다음, "{n}번 항목으로 이동"), 활성 표시는 `aria-current`. 페이지 h1 은 하나로 유지한다.
