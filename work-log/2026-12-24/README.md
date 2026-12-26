# 2026년 12월 24일

두 작업을 한 파일에 적는다 — 정체성 인트로(운영 반영)와 1:1 도입 문의 창구(PR #7).

## 홈 맨 앞의 정체성 인트로

### 요청과 반영 범위

오너 요청(2026-12-24): 홈에 들어오면 제품 소개보다 먼저, **우리가 누구인지를 한 장면과 한 문장으로 말하는 첫 화면**을 보여 준다. 시안·문구·사진·자리는 오너가 정했고, 설계를 승인받은 뒤 구현했다. 설계 정본은 groupware-demo `intent/works/spec.md` §3.1이다.

작업 브랜치는 `feat/identity-intro` (`main` `c93a8d4` 에서 시작). **2026-12-24 [PR #9](https://github.com/isungse/roseai/pull/9) 로 운영에 반영했다** (`d2f16aa`). 같은 날 사진을 더 밝고 또렷하게 고친 내용은 맨 아래 「같은 날 보완」에 있다.

홈의 순서와 내용은 그대로이고 맨 앞에 한 화면이 더해진다. 다른 페이지는 바뀌지 않는다. 같은 날의 문의 창구([PR #7](https://github.com/isungse/roseai/pull/7))와 제품 변경 반영([PR #8](https://github.com/isungse/roseai/pull/8))은 별도 PR이다.

### 구현 결과

- **인트로 한 화면**(`IdentityIntro`): 사진 한 장이 창 전체를 채우고, 왼쪽 아래에 문장 두 줄, 오른쪽 아래에 작은 줄·제품명·스크롤 표시가 놓인다. 위쪽 줄에는 흰 로고와 기능 메뉴 6개(좁은 화면은 로고만). 제품 화면·기능 타일·숫자는 없다.
- **자리**: TopBar 위, 1360 셸 밖. 한 화면 내리면 지금의 홈이 TopBar 부터 그대로 이어진다. 루트 레이아웃에 두고 `HomeOnly` 가 홈에서만 그린다.
- **메뉴**: TopBar 와 같은 데이터에서 읽도록 `useProductLinks` 로 모았다.
- **사진**: `public/images/intro-desk.jpg` (2048×1152, 163 KB — 아래 「같은 날 보완」에서 3840×2160 으로 바꿨다). 생성 도구로 만든 그림이라 실명을 붙이지 않았다. 브라우저가 받는 크기는 AVIF 기준 30 KB 이하다 (Preview 에서 3배 화면 휴대폰 28 KB, 1440×900 25 KB). 원본 PNG 에 있던 AI 생성 표식이 변환하면서 빠져서, JPEG 에 표준 표식(IPTC `DigitalSourceType`)을 다시 넣었다. 화소는 그대로다.
- **움직임**: 사진이 5초 동안 5% 커지고 글자가 자리를 잡는다. 한 번만 재생하고 5초에 멈춘다. 「움직임 줄이기」에서는 처음부터 완성된 모습이다.
- **로고로 홈에 올 때**: Next 라우터가 페이지의 첫 요소로 스크롤하므로, `app/page.tsx` 맨 앞에 문서 맨 위에 놓인 1px 요소를 두어 인트로부터 보이게 했다.
- **「본문 바로가기」**: 인트로를 지나 제품 소개로 간다. `main` 에 TopBar 높이만큼 `scroll-mt` 를 두었다.
- **홈 히어로 아트워크**는 이제 둘째 화면이라 먼저 받지 않는다(lazy).

#### 시안과 다른 점

- 「도입 문의」 버튼이 없다. `/inquiry` 가 아직 운영에 없어서다. **PR #7 이** 인트로 위쪽 줄에 넣는다(흰 테두리, 모서리 10px, 높이 40px, 좁은 화면에도 표시).
- 문장이 서서히 나타나지 않는다. 시안은 한 줄씩 투명한 상태에서 떠올랐는데, 그대로 만들면 Lighthouse 모바일에서 LCP 4.4초·성능 85가 나왔다. 처음부터 보이면서 위로 떠오르게 바꾸니 LCP 0.9초·성능 100이 됐다.
- 그늘 색은 시안의 따뜻한 검정 대신 사이트의 `ink` 다.

### 반영 문구 전문

`messages/ko.json` 의 새 키 `works.intro` 전부다. `\n` 은 의도한 줄바꿈이다. 다른 문구는 바꾸지 않았다.

| 키 | 문구 | 보이는 곳 |
|---|---|---|
| `works.intro.title` | 회사의 하루가\n여기서 시작됩니다. | 왼쪽 아래 문장 |
| `works.intro.tagline` | 아날로그에서 AI·AX로 | 오른쪽 아래 작은 줄 (그 아래 `ROSE-AI WORKS`) |
| `works.intro.scroll` | 스크롤 | 오른쪽 아래 스크롤 표시 |
| `works.intro.imageAlt` | 해가 뜨는 창가 사무실, 책상 앞에 서서 사원증 줄을 쥔 직원의 뒷모습 | 사진의 대체 텍스트 |
| `works.intro.label` | 첫 화면 | 스크린리더용 영역 이름 |
| `works.intro.navLabel` | 첫 화면 메뉴 | 스크린리더용 메뉴 이름 |

### 수정 파일

| 영역 | 파일 |
|---|---|
| 인트로 | 새 `components/layout/IdentityIntro.tsx`, `HomeOnly.tsx`, `useProductLinks.ts`, `public/images/intro-desk.jpg` |
| 연결 | `app/layout.tsx`, `app/page.tsx`, `components/layout/TopBar.tsx`, `Logo.tsx`(흰색 변형), `app/_components/WorksHero.tsx` |
| 디자인 | `app/globals.css` — 글자 크기 토큰 3개, 등장 움직임, 그늘, 사진 위 포커스 링 |
| 문구와 글꼴 | `messages/ko.json`, `app/fonts/PretendardVariable.subset.woff2`, `app/fonts/subset-chars.ts` |
| 규칙 | `.claude/rules/design-system.md`, `accessibility.md`, `seo.md`, `content.md`, `code-style.md` |

### 검증 결과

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

### 운영 반영 전에 확인할 것

- [x] Preview 에서 홈 모바일 Lighthouse 성능 ≥ 90
- [x] 실제 휴대폰에서 사진의 선명도와 문장의 크기 — 오너 확인: 흐리기보다 어둡다 → 아래 「같은 날 보완」
- [x] 생성한 사진에 표기가 필요한지 — 지금은 의무가 아니다. 화면에 안내 문구는 두지 않기로 오너가 정했다 (groupware-demo spec §12.9)
- [ ] PR #7·#8 과 겹치는 파일: 두 PR 이 각각 `main` 을 합친 뒤 `npm run font:subset` 을 다시 돌리고 이 README 를 한 파일로 합친다

### 같은 날 보완 — 사진을 더 밝고 또렷하게

작업 브랜치 `fix/intro-photo-clarity` (`main` `d2f16aa` 에서 시작). 오너가 실제 휴대폰과 32인치 모니터에서 보고 말한 두 가지를 고쳤다: 휴대폰에서 사진이 **어둡고**, PC 전체 화면에서 화질이 **조금 흐리다**. 문구 · 배치 · 움직임은 그대로다.

2026-12-24 오너가 고친 화면을 보고 [PR #10](https://github.com/isungse/roseai/pull/10) 을 운영에 올리기로 정했다. 1440px 보다 넓은 창에서 글자를 창 양끝으로 보내는 안도 견줘 보았고, **지금처럼 본문과 같은 1360 폭(가운데 정렬)을 유지**하기로 했다.

#### 원인과 고친 것

| 증상 | 원인 | 고친 것 |
|---|---|---|
| 휴대폰에서 어둡다 | 글자용 그늘의 정지점이 퍼센트라, 세로로 긴 화면에서는 위아래 그늘이 거의 전부를 덮었다 | 정지점을 px 로 바꿔 메뉴와 문장 뒤에만 깔았다. 사진의 어두운 부분도 조금 밝혔다 |
| 큰 화면에서 흐리다 | 2048×1152 사진이 32인치에서 1.3–2배로 늘어났다. 압축으로 잃는 세부는 약 7%뿐이었다 | 같은 사진을 3840×2160 으로 키우고, 이 사진만 `quality` 를 85로 올렸다 |

배경의 도시와 모니터는 초점이 뒤로 빠진 사진이라 그대로 부드럽다.

#### 전후 비교

| 항목 | 전 | 후 |
|---|---|---|
| 휴대폰 390×844 평균 밝기 (0–255) · 거의 검정인 면적 | 73 · 51% | 103 · 23% |
| 32인치 2560×1300 평균 밝기 · 거의 검정인 면적 | 79 · 35% | 102 · 18% |
| 사진이 늘어나는 배율: 32인치 QHD · 32인치 4K · 3배 화면 휴대폰 | 1.31 · 1.97 · 2.31 | 0.70 · 1.05 · 1.23 |
| 브라우저가 받는 사진 (AVIF): 1440 창 / 32인치 · 3배 화면 휴대폰 | 24 KB / 27 KB | 37 KB / 116 KB |

#### 검증

| 검증 | 결과 |
|---|---|
| `eslint` · `tsc --noEmit` · `build` | 통과 |
| 사진 위 글자의 대비 (글자 뒤 가장 밝은 2%, 창 크기 16가지 320×568 – 3840×2020 에서 가장 낮은 값) | 문장 4.7:1 · 작은 줄 5.0:1 · 메뉴 5.5:1 · 로고 4.6:1 · 제품명 5.8:1 · 스크롤 7.6:1. 모두 4.5:1 이상 |
| 가로 넘침 · 인트로 높이 · 페이지 오류 | 0 · 창 높이와 같음 · 0건 |
| 다른 페이지 (`/approval`, `/tour`, 없는 주소) | 인트로 사진의 `img` · preload 0건 |
| Lighthouse 13.6.0, 홈 모바일, 로컬 프로덕션 빌드 2회 | 성능 100 · 접근성 100, LCP 0.9초, CLS 0 |
| Lighthouse 13.6.0, Preview, 모바일 | 홈 2회 모두 성능 99 · 접근성 100 · SEO 100, LCP 1.4초와 1.1초. `/approval` 은 성능 93 · 접근성 100 · SEO 100. SEO 는 운영 밖에서 막아 둔 두 항목을 뺀 값 |
| Preview 응답과 사진 크기 | 페이지 7개 · sitemap · OG 이미지 200. 사진은 1440 창 37 KB, 32인치와 3배 화면 휴대폰 116 KB |

바뀐 파일: `public/images/intro-desk.jpg`, `app/globals.css`(`identity-shade`), `components/layout/IdentityIntro.tsx`, `next.config.ts`, 규칙 `design-system.md` · `deployment.md`.

## 1:1 도입 문의 창구

### 요청과 반영 범위

오너 요청(2026-12-24): 방문자가 그룹웨어 도입을 문의할 수 있는 **1:1 문의 창구**를 만든다. 지금까지 사이트는 문의 폼·도입 문의 버튼·연락처를 두지 않았으므로(2026-10-27 결정), 이 작업은 그 결정을 바꾼다 — 연락 경로는 이제 `/inquiry` 하나다. 요금·FAQ·전화/이메일 표기는 여전히 두지 않는다.

작업 브랜치는 `feat/inquiry`. **이 기록을 쓰는 시점에는 PR 단계이며 운영에 반영되지 않았다.** 운영에 올리기 전에 정해야 할 것은 맨 아래 "운영 반영 전에 정할 것"에 있다.

### 구현 결과

- `/inquiry` 페이지: 왼쪽에 안내(제목·진행 순서 3단계), 오른쪽에 양식. 모바일은 안내 → 양식 순서로 쌓인다.
- 양식 항목: 회사·기관명, 담당자 이름, 이메일, 연락처(선택), 문의 유형(도입 상담·시연 요청·기능 문의·기타), 예상 사용 인원(선택), 문의 내용, 개인정보 수집·이용 동의.
- 제출은 Server Action(`app/inquiry/actions.ts`) 하나다. JavaScript 가 꺼져 있어도 같은 주소로 제출되어 같은 결과 화면이 나온다.
- 검증은 서버 한 곳. 오류는 필드 아래 문장(아이콘 포함)과 양식 위 안내로 보이고, 포커스가 첫 오류 필드로 간다. 입력한 값은 그대로 남는다.
- 전송이 서버에 닿지 못해도(오프라인 등) 오류 페이지로 넘어가지 않고, 안내 문구를 보이며 입력한 값을 지킨다.
- 저장: Supabase 테이블 `works_inquiries` (Data API 에 `fetch`). 테이블 SQL 과 1년 보존 기간 작업 SQL 을 `supabase/migrations/` 에 추가했다 — **아직 어떤 프로젝트에도 실행하지 않았다.**
- 알림: 세 환경변수가 있으면 Resend 로 운영자에게 메일을 보낸다(답장 주소 = 문의한 사람). 없으면 건너뛴다.
- 자동 접수 방지: 함정 필드, 같은 주소 1시간 5건 제한(IP 는 키가 있는 해시로만 저장). 제한은 테이블의 insert 트리거가 건다 — 아래 "리뷰 반영".
- 진입 경로: 상단 바 오른쪽의 「도입 문의」 버튼(모바일은 로고 옆), 홈·기능 상세·투어 맨 아래의 도입 문의 밴드, 바닥글 링크, sitemap.
- 버튼 모양을 `components/ui/buttonStyles.ts` 로 모으고 `sm` 크기와 `inverse` 변형을 더했다. 입력 글자용 `font-input` 토큰을 더했다(서브셋 글꼴과 섞이지 않게).
- 규칙: `inquiry.md` 신설, `content.md`·`deployment.md`·`code-style.md`·`design-system.md`·`accessibility.md`·`i18n.md`·`seo.md` 갱신.

### 반영 문구 전문

`messages/ko.json` 에 새로 넣은 키 전부다. `\n` 은 의도한 줄바꿈, `{max, number}`·`{company}` 는 자리표시자다.

| 키 | 문구 |
|---|---|
| `common.inquiry` | 도입 문의 |
| `inquiry.meta.title` | 도입 문의 |
| `inquiry.meta.description` | ROSE-AI WORKS 도입을 검토하고 있다면 1:1로 문의해 주세요. 회사와 담당자 정보, 궁금한 내용을 남기면 확인한 뒤 이메일로 회신드립니다. 전자결재·메신저·근태관리·게시판·업무지원을 묶은 회사 그룹웨어의 도입 문의 창구입니다. |
| `inquiry.eyebrow` | 1:1 문의 |
| `inquiry.title` | 도입이 궁금하다면\n1:1로 답해 드립니다 |
| `inquiry.lead` | 회사와 담당자 정보, 궁금한 내용을 남겨 주세요. 확인한 뒤 남겨 주신 이메일로 회신드립니다. |
| `inquiry.steps.title` | 문의는 이렇게 진행됩니다 |
| `inquiry.steps.items[0].title` | 문의 남기기 |
| `inquiry.steps.items[0].body` | 양식에 회사와 궁금한 내용을 적어 보냅니다. |
| `inquiry.steps.items[1].title` | 내용 확인 |
| `inquiry.steps.items[1].body` | 담당자가 문의 내용을 확인합니다. |
| `inquiry.steps.items[2].title` | 이메일 회신 |
| `inquiry.steps.items[2].body` | 남겨 주신 이메일 주소로 답변을 보냅니다. |
| `inquiry.form.title` | 문의 양식 |
| `inquiry.form.requiredNote` | (선택) 표시가 없는 항목은 모두 적어 주세요. |
| `inquiry.form.optional` | (선택) |
| `inquiry.form.fields.company.label` | 회사·기관명 |
| `inquiry.form.fields.name.label` | 담당자 이름 |
| `inquiry.form.fields.email.label` | 이메일 |
| `inquiry.form.fields.email.hint` | 회신받을 주소를 적어 주세요. |
| `inquiry.form.fields.phone.label` | 연락처 |
| `inquiry.form.fields.phone.hint` | 전화로 연락받고 싶다면 적어 주세요. |
| `inquiry.form.fields.headcount.label` | 예상 사용 인원 |
| `inquiry.form.fields.headcount.none` | 선택 안 함 |
| `inquiry.form.fields.headcount.options.upTo50` | 50명 이하 |
| `inquiry.form.fields.headcount.options.upTo300` | 51~300명 |
| `inquiry.form.fields.headcount.options.upTo1000` | 301~1,000명 |
| `inquiry.form.fields.headcount.options.over1000` | 1,000명 초과 |
| `inquiry.form.fields.topic.label` | 문의 유형 |
| `inquiry.form.fields.topic.options.adoption` | 도입 상담 |
| `inquiry.form.fields.topic.options.demo` | 시연 요청 |
| `inquiry.form.fields.topic.options.feature` | 기능 문의 |
| `inquiry.form.fields.topic.options.other` | 기타 |
| `inquiry.form.fields.message.label` | 문의 내용 |
| `inquiry.form.fields.message.hint` | 사용 인원, 지금 쓰는 그룹웨어, 먼저 필요한 기능을 적어 주시면 더 정확히 답해 드릴 수 있습니다. |
| `inquiry.form.consent.title` | 개인정보 수집·이용 안내 |
| `inquiry.form.consent.intro` | ROSE-AI는 도입 문의에 답하기 위해 아래 개인정보를 수집·이용합니다. |
| `inquiry.form.consent.items[0].term` | 수집 항목 |
| `inquiry.form.consent.items[0].description` | 회사·기관명, 담당자 이름, 이메일, 연락처(선택), 예상 사용 인원(선택), 문의 내용 |
| `inquiry.form.consent.items[1].term` | 이용 목적 |
| `inquiry.form.consent.items[1].description` | 도입 문의 확인과 회신 |
| `inquiry.form.consent.items[2].term` | 보유 기간 |
| `inquiry.form.consent.items[2].description` | 접수일부터 1년 동안 보관한 뒤 파기합니다. |
| `inquiry.form.consent.items[3].term` | 동의 거부 |
| `inquiry.form.consent.items[3].description` | 동의하지 않을 수 있습니다. 다만 동의하지 않으면 문의를 접수할 수 없습니다. |
| `inquiry.form.consent.extra` | 자동 접수를 막기 위해 접속 IP 주소는 되돌릴 수 없게 암호화한 값으로만 함께 보관합니다. |
| `inquiry.form.consent.label` | 개인정보 수집·이용에 동의합니다. |
| `inquiry.form.submit` | 문의 보내기 |
| `inquiry.form.pending` | 보내는 중입니다 |
| `inquiry.form.invalid` | 입력한 내용을 다시 확인해 주세요. |
| `inquiry.form.errors.company.required` | 회사·기관명을 적어 주세요. |
| `inquiry.form.errors.company.tooLong` | 회사·기관명은 {max, number}자까지 적을 수 있습니다. |
| `inquiry.form.errors.name.required` | 담당자 이름을 적어 주세요. |
| `inquiry.form.errors.name.tooLong` | 담당자 이름은 {max, number}자까지 적을 수 있습니다. |
| `inquiry.form.errors.email.required` | 이메일 주소를 적어 주세요. |
| `inquiry.form.errors.email.tooLong` | 이메일 주소가 너무 깁니다. |
| `inquiry.form.errors.email.invalid` | 이메일 주소 형식을 확인해 주세요. |
| `inquiry.form.errors.phone.tooLong` | 연락처는 {max, number}자까지 적을 수 있습니다. |
| `inquiry.form.errors.phone.invalid` | 연락처는 숫자와 하이픈(-)으로 적어 주세요. |
| `inquiry.form.errors.headcount.invalid` | 예상 사용 인원을 다시 골라 주세요. |
| `inquiry.form.errors.topic.required` | 문의 유형을 골라 주세요. |
| `inquiry.form.errors.topic.invalid` | 문의 유형을 다시 골라 주세요. |
| `inquiry.form.errors.message.required` | 문의 내용을 적어 주세요. |
| `inquiry.form.errors.message.tooLong` | 문의 내용은 {max, number}자까지 적을 수 있습니다. |
| `inquiry.form.errors.consent.required` | 개인정보 수집·이용에 동의해야 문의를 보낼 수 있습니다. |
| `inquiry.form.failed.unavailable` | 지금은 문의를 접수하지 못했습니다. 잠시 뒤 다시 보내 주세요. |
| `inquiry.form.failed.rateLimited` | 짧은 시간에 문의가 여러 번 접수되었습니다. 잠시 뒤 다시 보내 주세요. |
| `inquiry.form.done.title` | 문의가 접수되었습니다 |
| `inquiry.form.done.body` | 확인한 뒤 남겨 주신 이메일 주소로 회신드리겠습니다. |
| `inquiry.form.done.home` | 홈으로 돌아가기 |
| `inquiry.form.done.tour` | 전체 메뉴 둘러보기 |
| `inquiry.banner.eyebrow` | 도입 문의 |
| `inquiry.banner.title` | 도입을 검토하고 계신가요? |
| `inquiry.banner.body` | 궁금한 내용을 남겨 주시면 1:1로 답해 드립니다. |
| `inquiry.banner.button` | 도입 문의하기 |
| `inquiry.notify.subject` | [ROSE-AI WORKS] 도입 문의 — {company} |
| `inquiry.notify.empty` | 적지 않음 |
| `inquiry.notify.footer` | 이 메일에 답장하면 문의한 분의 이메일 주소로 전송됩니다. |

### 수정 파일

- 새 파일: `app/inquiry/page.tsx`, `app/inquiry/actions.ts`, `app/inquiry/_components/{InquiryForm.tsx,InquiryFields.tsx,fields.tsx,choices.tsx,copy.ts}`, `app/_components/InquiryBanner.tsx`, `components/ui/buttonStyles.ts`, `lib/data/inquiry.ts`, `lib/inquiry/{validate.ts,store.ts,notify.ts}`, `lib/env.server.ts`, `supabase/migrations/20261224090000_works_inquiries.sql`, `supabase/migrations/20261224090100_works_inquiries_retention.sql`, `.claude/rules/inquiry.md`
- 고친 파일: `app/page.tsx`, `app/tour/page.tsx`, `app/_components/{FeaturePage.tsx,TourBanner.tsx}`, `app/sitemap.ts`, `app/globals.css`, `components/layout/{TopBar.tsx,Footer.tsx}`, `components/ui/ButtonLink.tsx`, `messages/ko.json`, `.env.local.example`, 글꼴 서브셋 2개, 규칙 문서 7개, `CLAUDE.md`

### 검증 결과

실제 Supabase·Resend 에는 한 번도 연결하지 않았다. 로컬 모의 서버(Data API 와 Resend 흉내, 테이블 `check` 와 같은 규칙으로 거부)를 띄우고, 개발 서버의 저장소 주소를 프로세스 환경변수로 모의 서버에 돌려 확인했다.

| 확인 | 결과 |
|---|---|
| `npm run lint` | 통과 (경고 0) |
| `npm run build` | 통과 — `/inquiry` 는 정적 페이지로 생성 |
| 빈 제출 | 필드별 오류 6개, 포커스가 회사·기관명으로 이동, 양식 위 안내 표시 |
| 정상 접수 | 완료 화면 + 포커스 이동, 모의 저장소에 1행(줄바꿈·선택 항목·동의 시각·안내문 버전 포함) |
| 저장 실패(모의 500) | 「지금은 문의를 접수하지 못했습니다」, 입력값 전부 유지, 서버 로그에 행 내용 없음 |
| 전송 실패(브라우저 요청을 막아 흉내) | 페이지가 바뀌지 않고 같은 안내 표시, 입력값 전부 유지 |
| 횟수 제한 | 같은 주소 5건 뒤 6번째 거절, 입력값 유지 (JavaScript 없는 제출도 같음) |
| 한꺼번에 10건(같은 주소) | 5건 저장 · 5건 거절 — 모의 저장소 기준. 사이트는 저장소의 판정을 그대로 전한다 |
| 저장소 앞단의 429(제한 코드 없음) | 횟수 제한이 아니라 「지금은 문의를 접수하지 못했습니다」 |
| 테이블 SQL (로컬 PostgreSQL 18.1 임시 DB · PGlite) | 규칙·권한 17개 통과, 같은 주소 동시 저장 20건 × 30회 모두 5건에서 멈춤 — 아래 "리뷰 반영" |
| 함정 필드 | 완료 화면, 저장 0행 |
| JavaScript 없는 제출 | 완료 화면과 오류 화면 모두 서버 응답만으로 표시 |
| 알림 메일 | 모의 Resend 에 제목·본문·답장 주소 도착 |
| 375 폭 | 가로 넘침 0, 제목 2줄, 입력 글자 16px |

Lighthouse 는 이 브랜치의 Preview 배포에서 측정한다(로컬 미측정).

### 리뷰 반영 — 접수 횟수 제한을 테이블로

PR 의 자동 리뷰가 짚은 것: 서버가 "최근 건수를 세고(HEAD) → 넣는(POST)" 두 요청으로 제한을 걸면, 같은 주소에서 동시에 온 제출이 모두 같은 건수를 보고 통과한다. 제한이 5건이어도 한꺼번에 보낸 만큼 저장되고 알림 메일도 그만큼 나간다.

고친 것:

- 제한을 **테이블의 insert 트리거**로 옮겼다(`works_inquiries_limit_per_address`, 테이블 SQL 과 같은 파일). 트리거는 주소 해시별 잠금을 잡고 최근 1시간의 행을 센 뒤, 5건이 차 있으면 `PT429` 로 거절한다. 세는 일과 넣는 일이 한 트랜잭션 안에서 차례로 일어난다.
- 서버는 미리 세지 않는다. 넣어 보고, 응답의 `"code": "PT429"` 를 읽어 「짧은 시간에 문의가 여러 번 접수되었습니다」를 보인다. 제출 한 번에 저장소 요청이 2회에서 1회로 줄었고, "건수 확인이 실패하면 통과" 분기는 없어졌다.
- 트리거 함수는 `search_path` 를 비워 고정했고, 어느 역할에도 실행 권한을 주지 않았다(트리거로만 돈다). `service_role` 의 권한은 그대로 `select`·`insert` 다.

확인 (모두 로컬 — 실제 Supabase 프로젝트에는 연결하지 않았다):

- **규칙과 권한**: 테이블 SQL 을 PostgreSQL 18.1(시험용으로 따로 만든 임시 DB)과 PGlite(Node 안에서 도는 Postgres) 두 곳에 그대로 실행해 17개를 확인했다 — 같은 주소 5건 저장, 6번째 `PT429`, 다른 주소와 주소 없는 행은 영향 없음, 1시간이 지나면 다시 허용, `anon`·`authenticated` 는 넣기·읽기 모두 거절, `service_role` 은 수정·삭제 거절, RLS 켜짐·정책 0, 함수 실행 권한 없음.
- **동시 저장**: 임시 PostgreSQL 18.1 에 연결 20개를 열어 같은 주소의 저장을 한꺼번에 보내기를 30회 반복했다. 연결마다 Data API 가 요청 하나에 하는 것처럼 트랜잭션 하나 · `service_role` · insert 한 건이다. 30회 모두 정확히 5건 저장 · 15건 `PT429`.
- **대조**: 같은 시험을 잠금만 뺀 트리거로 돌리면 30회 모두 제한을 넘었고(한 회에 많게는 13건), 고치기 전 방식(세고 나서 넣기)으로 돌려도 30회 모두 넘었다(한 회에 많게는 20건). 이 시험이 문제를 잡아낸다는 뜻이다.
- **잠금의 범위**: 서로 다른 주소 20개의 동시 저장은 모두 저장됐고, 한 주소의 끝나지 않은 저장이 다른 주소를 기다리게 하지 않았다. 같은 주소의 6번째는 아직 커밋되지 않은 5번째를 기다렸다가 거절됐고, 5번째가 취소되면 기다리던 것이 저장됐다.
- 사이트는 모의 저장소(같은 규칙)로 12개를 다시 확인했다 — 위 표.
- **확인하지 못한 것**: Data API 가 `PT429` 를 HTTP 429 와 `"code": "PT429"` 로 돌려주는 부분. PostgREST 문서에 따른 것이고, 로컬에는 PostgREST 가 없어 모의 저장소가 그 응답을 흉내 냈다. Preview 를 실제 프로젝트에 연결한 뒤 같은 주소로 6건을 보내 확인한다. 응답이 다르게 오더라도 6번째가 저장되지 않는 것은 같고, 방문자에게는 횟수 안내 대신 「지금은 문의를 접수하지 못했습니다」가 보인다.

### 2026-12-25 — 문의로 가는 메뉴 숨김

오너 결정(2026-12-25): 저장소가 준비될 때까지 도입 문의 메뉴를 보이지 않는다.

- 상단 바 버튼 · 맨 아래 밴드 · 바닥글 링크 · sitemap 이 스위치 하나(`INQUIRY_LISTED`, `lib/data/inquiry.ts`)를 따른다. 지금은 꺼져 있다.
- `/inquiry` 페이지는 주소를 직접 열 때만 나오고 noindex 다 — 메뉴에 올리기 전에 저장을 시험하기 위해서다.
- 문구 · 양식 · 저장 방식은 바꾸지 않았다.

확인(로컬 운영 빌드, 1440 · 390 폭): 홈 · 기능 상세 5장 · 투어에서 `/inquiry` 링크와 「도입 문의」 글자 0 · `/inquiry` 200 과 noindex · sitemap 7개(문의 없음) · 가로 넘침 0 · 스크립트 오류 0. `eslint` · `tsc --noEmit` · `npm run build` 통과.

### 운영 반영 전에 정할 것

- 문의를 저장할 Supabase 프로젝트와, 거기에 `works_inquiries` SQL 을 실행하는 일. Vercel 에 남아 있는 `NEXT_PUBLIC_SUPABASE_URL`·`SUPABASE_SECRET_KEY` 가 가리키는 프로젝트가 지금도 살아 있는지 확인이 필요하다.
- 알림을 받을 주소와 보내는 주소(도메인 인증), Resend 사용 여부.
- 개인정보 안내문의 보유 기간(안 1년)과 개인정보 처리방침 게시 여부.
- 문의 유형·예상 사용 인원 선택지와 안내 문구 확정.
- 위가 끝나고 시험 문의가 저장되는 것을 확인한 뒤, 메뉴에 보이기(`INQUIRY_LISTED`).
