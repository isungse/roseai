# 2026년 12월 24일 홈 맨 앞의 정체성 인트로

## 요청과 반영 범위

오너 요청(2026-12-24): 홈에 들어오면 제품 소개보다 먼저, **우리가 누구인지를 한 장면과 한 문장으로 말하는 첫 화면**을 보여 준다. 시안·문구·사진·자리는 오너가 정했고, 설계를 승인받은 뒤 구현했다. 설계 정본은 groupware-demo `intent/works/spec.md` §3.1이다.

작업 브랜치는 `feat/identity-intro` (`main` `c93a8d4` 에서 시작). **이 기록을 쓰는 시점에는 PR 단계이며 운영에 반영되지 않았다.**

홈의 순서와 내용은 그대로이고 맨 앞에 한 화면이 더해진다. 다른 페이지는 바뀌지 않는다. 같은 날의 문의 창구([PR #7](https://github.com/isungse/roseai/pull/7))와 제품 변경 반영([PR #8](https://github.com/isungse/roseai/pull/8))은 별도 PR이다.

## 구현 결과

- **인트로 한 화면**(`IdentityIntro`): 사진 한 장이 창 전체를 채우고, 왼쪽 아래에 문장 두 줄, 오른쪽 아래에 작은 줄·제품명·스크롤 표시가 놓인다. 위쪽 줄에는 흰 로고와 기능 메뉴 6개(좁은 화면은 로고만). 제품 화면·기능 타일·숫자는 없다.
- **자리**: TopBar 위, 1360 셸 밖. 한 화면 내리면 지금의 홈이 TopBar 부터 그대로 이어진다. 루트 레이아웃에 두고 `HomeOnly` 가 홈에서만 그린다.
- **메뉴**: TopBar 와 같은 데이터에서 읽도록 `useProductLinks` 로 모았다.
- **사진**: `public/images/intro-desk.jpg` (2048×1152, 163 KB). 생성 도구로 만든 그림이라 실명을 붙이지 않았다. 브라우저가 받는 크기는 AVIF 기준 30 KB 이하다 (Preview 에서 3배 화면 휴대폰 28 KB, 1440×900 25 KB). 원본 PNG 에 있던 AI 생성 표식이 변환하면서 빠져서, JPEG 에 표준 표식(IPTC `DigitalSourceType`)을 다시 넣었다. 화소는 그대로다.
- **움직임**: 사진이 5초 동안 5% 커지고 글자가 자리를 잡는다. 한 번만 재생하고 5초에 멈춘다. 「움직임 줄이기」에서는 처음부터 완성된 모습이다.
- **로고로 홈에 올 때**: Next 라우터가 페이지의 첫 요소로 스크롤하므로, `app/page.tsx` 맨 앞에 문서 맨 위에 놓인 1px 요소를 두어 인트로부터 보이게 했다.
- **「본문 바로가기」**: 인트로를 지나 제품 소개로 간다. `main` 에 TopBar 높이만큼 `scroll-mt` 를 두었다.
- **홈 히어로 아트워크**는 이제 둘째 화면이라 먼저 받지 않는다(lazy).

### 시안과 다른 점

- 「도입 문의」 버튼이 없다. `/inquiry` 가 아직 운영에 없어서다. PR #7과 이 PR 가운데 **나중에 머지하는 쪽**이 인트로 위쪽 줄에 넣는다(흰 테두리, 모서리 10px, 높이 40px, 좁은 화면에도 표시).
- 문장이 서서히 나타나지 않는다. 시안은 한 줄씩 투명한 상태에서 떠올랐는데, 그대로 만들면 Lighthouse 모바일에서 LCP 4.4초·성능 85가 나왔다. 처음부터 보이면서 위로 떠오르게 바꾸니 LCP 0.9초·성능 100이 됐다.
- 그늘 색은 시안의 따뜻한 검정 대신 사이트의 `ink` 다.

## 반영 문구 전문

`messages/ko.json` 의 새 키 `works.intro` 전부다. `\n` 은 의도한 줄바꿈이다. 다른 문구는 바꾸지 않았다.

| 키 | 문구 | 보이는 곳 |
|---|---|---|
| `works.intro.title` | 회사의 하루가\n여기서 시작됩니다. | 왼쪽 아래 문장 |
| `works.intro.tagline` | 아날로그에서 AI·AX로 | 오른쪽 아래 작은 줄 (그 아래 `ROSE-AI WORKS`) |
| `works.intro.scroll` | 스크롤 | 오른쪽 아래 스크롤 표시 |
| `works.intro.imageAlt` | 해가 뜨는 창가 사무실, 책상 앞에 서서 사원증 줄을 쥔 직원의 뒷모습 | 사진의 대체 텍스트 |
| `works.intro.label` | 첫 화면 | 스크린리더용 영역 이름 |
| `works.intro.navLabel` | 첫 화면 메뉴 | 스크린리더용 메뉴 이름 |

## 수정 파일

| 영역 | 파일 |
|---|---|
| 인트로 | 새 `components/layout/IdentityIntro.tsx`, `HomeOnly.tsx`, `useProductLinks.ts`, `public/images/intro-desk.jpg` |
| 연결 | `app/layout.tsx`, `app/page.tsx`, `components/layout/TopBar.tsx`, `Logo.tsx`(흰색 변형), `app/_components/WorksHero.tsx` |
| 디자인 | `app/globals.css` — 글자 크기 토큰 3개, 등장 움직임, 그늘, 사진 위 포커스 링 |
| 문구와 글꼴 | `messages/ko.json`, `app/fonts/PretendardVariable.subset.woff2`, `app/fonts/subset-chars.ts` |
| 규칙 | `.claude/rules/design-system.md`, `accessibility.md`, `seo.md`, `content.md`, `code-style.md` |

## 검증 결과

`next start` 로 띄운 프로덕션 빌드에서 확인했다.

| 검증 | 결과 |
|---|---|
| `font:subset` · `eslint` · `tsc --noEmit` · `build` | 통과. 서브셋 465자, 101 KB |
| 창 크기 9가지 (360×640 – 2560×1440, 가로 휴대폰 844×390, 낮은 노트북 1366×650 포함) | 가로 넘침 0, 인트로 높이 = 창 높이, 바로 아래에 TopBar, 두 로고의 세로선 일치, 문장 2줄, `<h1>` 1개, 움직임 5.0초에 끝, 페이지 오류·외부 요청 0건 |
| 사진 위 글자의 대비 (글자 뒤 가장 밝은 2%, 9가지 창에서 가장 낮은 값) | 문장 4.9:1 · 작은 줄 6.6:1 · 메뉴 5.8:1 · 로고 5.7:1 · 스크롤 7.0:1 · 제품명 18.7:1 (기준: 문장 3:1, 나머지 4.5:1) |
| 이동 (PC·휴대폰) | 다른 페이지에서 로고 → 맨 위 인트로. 홈 → 메신저 → 뒤로가기 → 보던 자리. 「핵심 기능 보기」·「본문 바로가기」의 도착 자리가 TopBar 에 가리지 않음 |
| 다른 페이지 (`/approval`, `/tour`, 없는 주소) | 인트로 없음, 사진 요청 0건 |
| 인트로 아래의 홈 (1440·768·390, 운영과 비교) | 크기가 픽셀까지 같음. 이미지를 가린 비교에서 다른 값 0.003% 이하 |
| JavaScript 끔 · 움직임 줄이기 | 문구와 메뉴가 모두 보임 · 움직임 0 |
| axe 전체 규칙 (홈 1440·390, `/approval` 1440) | A·AA 위반 0건. 사진 위 글자의 대비는 도구가 판정하지 못해 위의 측정으로 대신함 |
| Lighthouse 13.6.0, 홈, 로컬 | 모바일 2회 모두 성능 100 · 접근성 100 · SEO 100, LCP 0.9초, CLS 0. PC 도 셋 다 100. SEO 는 운영 밖에서 막아 둔 `is-crawlable`·`robots-txt` 를 뺀 값 |
| Lighthouse 13.6.0, Preview, 모바일 | 홈 2회 모두 성능 100 · 접근성 100 · SEO 100, LCP 1.0초와 1.5초. `/approval` 은 성능 93 · 접근성 100 · SEO 100. SEO 는 위와 같은 두 항목을 뺀 값 |
| Preview 응답 | 홈 · 기능 상세 5개 · `/tour` · sitemap · OG 이미지 모두 200 |

홈에 있을 때 로고를 누르면 보던 자리에 머문다. 지금 운영 사이트도 같은 동작이라 고치지 않았다.

## 운영 반영 전에 확인할 것

- [x] Preview 에서 홈 모바일 Lighthouse 성능 ≥ 90
- [ ] 실제 휴대폰에서 사진의 선명도와 문장의 크기 — 원본 높이가 1152px 이라 3배 화면에서는 두 배쯤 늘려 그린다
- [x] 생성한 사진에 표기가 필요한지 — 지금은 의무가 아니다. 화면에 한 줄을 더할지는 오너가 정한다 (groupware-demo spec §12.9)
- [ ] PR #7·#8 과 겹치는 파일: 나중에 머지하는 쪽이 `main` 을 합친 뒤 `npm run font:subset` 을 다시 돌리고 이 README 를 한 파일로 합친다
