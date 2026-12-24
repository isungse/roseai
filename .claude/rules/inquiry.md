# Inquiry (1:1 도입 문의)

`/inquiry` 는 방문자가 ROSE-AI WORKS 도입을 문의하는 **유일한 연락 경로**다. 사이트에서 개인정보를 받는 곳도 여기 하나뿐이므로, 저장·알림·파기 방식과 화면의 안내문이 항상 같아야 한다. 환경변수 표는 `deployment.md`, 폼 구현 패턴은 `code-style.md`, 문구 원칙은 `content.md`.

## 흐름

```
/inquiry 양식 ─ Server Action submitInquiry (app/inquiry/actions.ts)
   1. 함정 필드(honeypot) 확인 ─ 채워져 있으면 저장하지 않고 완료 화면
   2. 검증 (lib/inquiry/validate.ts) ─ 오류면 필드별 코드와 입력값을 돌려줌
   3. 저장 (lib/inquiry/store.ts) ─ Supabase 테이블 works_inquiries.
      같은 주소에서 1시간 5건을 넘으면 테이블이 거절한다(아래 "자동 접수 방지")
   4. 응답 뒤 알림 메일 (lib/inquiry/notify.ts, 선택)
```

- **저장이 접수다.** 3번이 성공해야 완료 화면을 보인다. 알림 메일은 응답 뒤(`after`)에 보내고, 실패해도 접수 결과를 바꾸지 않는다 — 받은 문의를 메일 장애 때문에 "실패"로 보여 주면 방문자가 같은 문의를 다시 쓴다.
- **저장소에 닿지 못하면 숨기지 않는다.** "지금은 접수하지 못했습니다" 를 보이고 입력값을 그대로 남긴다. 성공한 척하면 문의가 사라진다.
- **접수 횟수 제한은 저장하는 자리에서 건다.** 서버가 먼저 세고 나서 넣지 않는다 — 동시에 온 제출이 모두 같은 수를 보고 통과한다.

## 저장소 (Supabase)

- 테이블 정의는 `supabase/migrations/` 의 SQL 이고, **Supabase Studio → SQL Editor 에서 직접 실행**한다(CLI 연동 없음). 파일명은 `YYYYMMDDHHMMSS_이름.sql`.
- 길이·선택지 제한은 세 곳이 같아야 한다: `lib/data/inquiry.ts`(입력 `maxLength`·검증) · `lib/inquiry/validate.ts` · 테이블 `check`. 하나를 바꾸면 셋을 함께 바꾼다.
- 테이블은 **RLS 를 켜고 정책을 두지 않는다.** 여기에 더해 `anon`·`authenticated` 의 권한을 거두고 `service_role` 에는 `select`·`insert` 만 준다 — 사이트 서버가 하는 일은 "한 건 넣기" 하나이고, `select` 는 넣을 때 도는 횟수 제한 트리거가 같은 주소의 최근 행을 세는 데 쓴다(트리거는 넣는 역할의 권한으로 돈다). 문의를 읽고 처리하는 일은 Studio 에서 한다.
- 접근은 클라이언트 라이브러리 없이 Data API(PostgREST)에 `fetch` 로 한다. secret key 는 `apikey` 와 `Authorization: Bearer` 두 헤더에 같은 값으로 보낸다(공식 클라이언트와 같은 방식).
- **로그에 문의 내용을 남기지 않는다.** PostgREST 오류의 `details` 에는 거부된 행이 그대로 들어 있으므로 `code` 와 `message` 만 기록한다.

## 개인정보

- 받는 항목은 회신에 필요한 것만: 회사·기관명, 담당자 이름, 이메일, 연락처(선택), 예상 사용 인원(선택), 문의 내용. 브라우저 정보(User-Agent)는 저장하지 않는다.
- 접속 IP 는 **키가 있는 해시**로만 저장하고 접수 횟수 제한에만 쓴다. 키는 서버가 이미 가진 secret key 에서 용도 문자열을 붙여 만든다 — 따로 등록할 값이 없어야 제한이 빠지지 않는다.
- 동의는 문의마다 `consented_at` 과 `notice_version` 으로 남긴다. **안내문(`inquiry.form.consent`)을 고치면 `INQUIRY_NOTICE_VERSION` 을 올린다** — 저장된 동의가 어느 문구에 대한 것인지 가려낼 수 있어야 한다.
- 안내문의 보유 기간과 **보존 기간 작업**(`*_works_inquiries_retention.sql`, Supabase Cron)의 기간은 같은 값이다. 한쪽만 바꾸지 않는다.
- 방문자가 적은 값을 화면에 되보여 줄 때는 이메일 주소만 쓴다(완료 화면). 회사명·이름·내용을 URL 이나 로그에 넣지 않는다.

## 자동 접수 방지

- 함정 필드 `website`: 화면 밖에 있고 탭 순서에서 빠져 사람은 채우지 않는다. 채워진 제출은 저장하지 않고 **완료 화면으로 답한다** — 거절 응답을 주면 스크립트가 함정을 가려낸다.
- 같은 주소에서 1시간 5건. **제한은 테이블의 insert 트리거 `works_inquiries_limit_per_address` 가 건다** — 건수와 시간 값도 그 SQL 에 있다. 주소별 잠금(advisory lock)을 잡고 최근 행을 센 뒤 넣으므로, 동시에 온 제출도 차례로 세어진다. 넘으면 `PT429` 를 일으키고(Data API 응답은 HTTP 429 + `"code": "PT429"`), `lib/inquiry/store.ts` 가 그 **코드**를 읽어 잠시 뒤 다시 보내 달라고 안내한다. 상태 코드만으로 판정하지 않는다 — 저장소 앞단의 429 는 이 제한이 아니라 장애다.
- 접속 주소를 알 수 없는 제출(`ip_hash` 없음)에는 제한이 걸리지 않는다.
- CAPTCHA 는 두지 않는다 — 외부 스크립트와 방문자 부담이 생긴다. 스팸이 실제로 늘면 그때 Vercel BotID 같은 플랫폼 수단부터 검토한다.

## 알림 메일 (선택)

- `RESEND_API_KEY` · `INQUIRY_NOTIFY_FROM` · `INQUIRY_NOTIFY_TO` 가 **모두** 있을 때만 Resend 로 보낸다. `INQUIRY_NOTIFY_TO` 는 쉼표로 여러 주소를 받는다. 보내는 주소의 도메인은 Resend 에서 인증돼 있어야 한다.
- 답장 주소(`reply_to`)가 문의한 사람의 이메일이라, 받은 메일에 답장하면 곧 회신이 된다.
- 방문자에게는 자동 메일을 보내지 않는다 — 양식에 남의 주소를 넣어 메일을 쏟아붓는 데 쓰일 수 있다.

## 바꿨을 때 확인

- 로컬에서는 실제 프로젝트에 닿지 않게 한다: `NEXT_PUBLIC_SUPABASE_URL` 을 로컬 모의 서버로 덮어써 띄운다(프로세스 환경변수가 `.env.local` 보다 우선한다).
- 확인할 것: 빈 제출(필드별 오류와 첫 오류로 포커스) · 정상 접수(완료 화면, 저장된 행) · 저장 실패(안내와 입력값 유지) · 횟수 제한 · 함정 필드 · JavaScript 없는 제출 · 390 폭.
- 테이블 SQL(제한 트리거·권한)을 바꾸면 Postgres 에서 직접 돌려 확인한다: 같은 주소 5건 저장 · 6번째 `PT429` · 1시간 지난 뒤 다시 허용 · `anon`·`authenticated` 거절 · `service_role` 의 수정·삭제 거절. 제한 트리거를 고쳤다면 연결을 여러 개 열어 같은 주소의 저장을 한꺼번에 보내고, 5건에서 멈추는지 본다(연결이 하나뿐인 Postgres 로는 볼 수 없다).
- Preview 배포에서 시험 문의 1건을 넣어 실제 저장을 확인하고 Studio 에서 지운다.
