# 2026년 12월 24일 1:1 도입 문의 창구

## 요청과 반영 범위

오너 요청(2026-12-24): 방문자가 그룹웨어 도입을 문의할 수 있는 **1:1 문의 창구**를 만든다. 지금까지 사이트는 문의 폼·도입 문의 버튼·연락처를 두지 않았으므로(2026-10-27 결정), 이 작업은 그 결정을 바꾼다 — 연락 경로는 이제 `/inquiry` 하나다. 요금·FAQ·전화/이메일 표기는 여전히 두지 않는다.

작업 브랜치는 `feat/inquiry`. **이 기록을 쓰는 시점에는 PR 단계이며 운영에 반영되지 않았다.** 운영에 올리기 전에 정해야 할 것은 맨 아래 "운영 반영 전에 정할 것"에 있다.

## 구현 결과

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

## 반영 문구 전문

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

## 수정 파일

- 새 파일: `app/inquiry/page.tsx`, `app/inquiry/actions.ts`, `app/inquiry/_components/{InquiryForm.tsx,InquiryFields.tsx,fields.tsx,choices.tsx,copy.ts}`, `app/_components/InquiryBanner.tsx`, `components/ui/buttonStyles.ts`, `lib/data/inquiry.ts`, `lib/inquiry/{validate.ts,store.ts,notify.ts}`, `lib/env.server.ts`, `supabase/migrations/20261224090000_works_inquiries.sql`, `supabase/migrations/20261224090100_works_inquiries_retention.sql`, `.claude/rules/inquiry.md`
- 고친 파일: `app/page.tsx`, `app/tour/page.tsx`, `app/_components/{FeaturePage.tsx,TourBanner.tsx}`, `app/sitemap.ts`, `app/globals.css`, `components/layout/{TopBar.tsx,Footer.tsx}`, `components/ui/ButtonLink.tsx`, `messages/ko.json`, `.env.local.example`, 글꼴 서브셋 2개, 규칙 문서 7개, `CLAUDE.md`

## 검증 결과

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

## 리뷰 반영 — 접수 횟수 제한을 테이블로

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

## 2026-12-25 — 문의로 가는 메뉴 숨김

오너 결정(2026-12-25): 저장소가 준비될 때까지 도입 문의 메뉴를 보이지 않는다.

- 상단 바 버튼 · 맨 아래 밴드 · 바닥글 링크 · sitemap 이 스위치 하나(`INQUIRY_LISTED`, `lib/data/inquiry.ts`)를 따른다. 지금은 꺼져 있다.
- `/inquiry` 페이지는 주소를 직접 열 때만 나오고 noindex 다 — 메뉴에 올리기 전에 저장을 시험하기 위해서다.
- 문구 · 양식 · 저장 방식은 바꾸지 않았다.

확인(로컬 운영 빌드, 1440 · 390 폭): 홈 · 기능 상세 5장 · 투어에서 `/inquiry` 링크와 「도입 문의」 글자 0 · `/inquiry` 200 과 noindex · sitemap 7개(문의 없음) · 가로 넘침 0 · 스크립트 오류 0. `eslint` · `tsc --noEmit` · `npm run build` 통과.

## 운영 반영 전에 정할 것

- 문의를 저장할 Supabase 프로젝트와, 거기에 `works_inquiries` SQL 을 실행하는 일. Vercel 에 남아 있는 `NEXT_PUBLIC_SUPABASE_URL`·`SUPABASE_SECRET_KEY` 가 가리키는 프로젝트가 지금도 살아 있는지 확인이 필요하다.
- 알림을 받을 주소와 보내는 주소(도메인 인증), Resend 사용 여부.
- 개인정보 안내문의 보유 기간(안 1년)과 개인정보 처리방침 게시 여부.
- 문의 유형·예상 사용 인원 선택지와 안내 문구 확정.
- 위가 끝나고 시험 문의가 저장되는 것을 확인한 뒤, 메뉴에 보이기(`INQUIRY_LISTED`).
