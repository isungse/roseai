# Code Style

ROSE-AI 홈페이지의 코드 컨벤션, 네이밍 규칙, 폴더 구조를 정의한다.

## 폴더 구조

```
app/                     # 한국어 고정 — 로케일 세그먼트 없음 (i18n.md)
  layout.tsx             # 루트 레이아웃: TopBar · Footer · JSON-LD
  page.tsx               # 홈
  [feature]/page.tsx     # 기능 상세 (generateStaticParams + dynamicParams = false)
  tour/page.tsx          # 전체 메뉴 투어
  inquiry/               # 1:1 도입 문의 — page.tsx · actions.ts(Server Action) · _components/
  _components/           # 홈·상세·투어가 함께 쓰는 페이지 컴포넌트
  fonts/                 # Pretendard 서브셋(생성물) + 생성 스크립트 subset.mjs (design-system.md)
  not-found.tsx · opengraph-image.tsx · sitemap.ts · robots.ts
components/
  ui/                    # 원자 단위 (ButtonLink, buttonStyles, RevealText…)
  layout/                # TopBar, NavLink, Logo, Footer, 홈 첫 화면(IdentityIntro · HomeOnly)
lib/
  data/                  # 번역 불변 데이터 상수와 경로 헬퍼 (works.ts, inquiry.ts)
  works/                 # 화면 그림(pictures.ts) · 투어 스냅샷 주소(snapshots.ts) · metadata.ts
  inquiry/               # 문의 검증(validate.ts) · 저장(store.ts) · 알림(notify.ts) — inquiry.md
  env.ts · env.server.ts · fonts.ts · utils.ts
i18n/request.ts          # next-intl 요청 설정 (locale 고정)
messages/ko.json         # 메시지 파일 하나
public/                  # 정적 에셋 (images/works, demos/works)
supabase/migrations/     # 문의 저장 테이블 SQL — Supabase Studio 에서 직접 실행 (inquiry.md)
```

원칙:
- 같은 패턴이 2번 이상 반복되면 `components/ui/` 또는 `lib/`로 추출
- 페이지 전용 컴포넌트는 해당 라우트 폴더 안에 `_components/`로 배치
- `_` 접두 폴더는 Next.js가 라우팅에서 제외하므로 private 구조에 활용

## 네이밍

| 대상 | 규칙 | 예시 |
|---|---|---|
| 컴포넌트 파일 | PascalCase `.tsx` | `HeroSection.tsx` |
| 훅 / 유틸 | camelCase `.ts` | `useScrollLock.ts`, `formatDate.ts` |
| 타입 / 인터페이스 | PascalCase, prefix 없음 | `User`, `ArticleMeta` |
| 상수 | UPPER_SNAKE_CASE | `MAX_RETRY` |
| 라우트 폴더 | kebab-case | `case-studies/` |
| i18n 키 | dot.camelCase | `hero.title` |

## TypeScript

- `any` 금지. 불가피하면 `unknown` + 타입가드.
- `interface`는 공개 객체 모양, `type`은 union/유틸리티.
- Props는 컴포넌트 파일 상단에 `interface ComponentNameProps` 로 명시.
- `import type` 을 사용해 런타임/타입 import 분리.
- 필드 종류마다 렌더가 갈리는 데이터는 **discriminated union** 으로 모델링한다. 예: 옛 문의 폼의 `CONTACT_FIELDS` 는 `kind: "input" | "textarea"` 로 분기되고, 폼 컴포넌트는 `switch (field.kind)` 로 narrow 한 뒤 각 브랜치에서 해당 필드만 접근했다. optional 필드 + 런타임 체크 조합을 쓰지 않는다 (참고 구현: git 이력의 `lib/data/contact.ts`, `components/sections/ContactForm.tsx` — 문의 폼 제거 때 삭제, 패턴은 유지).

## React / Next.js

- 기본은 Server Component. 상태·이벤트·브라우저 API가 필요할 때만 `"use client"`.
- `"use client"` 경계는 leaf에 가깝게. 트리 상단에 붙이면 번들이 전염된다.
- 데이터 fetching은 Server Component + `fetch` (Next 캐시 활용). 클라이언트 fetch는 SWR 대신 필요 시에만.
- `next/image`, `next/link`, `next/font` 는 반드시 사용.
- Next 16: 동적 세그먼트의 `params` 는 `Promise`. `const { feature } = await params` 패턴으로 받는다.

### "use client" 경계 전략

섹션을 통째로 클라이언트화하지 말 것. 상호작용하는 **조각만** 분리한다.

예 (현재 사이트 기준):

| 요소 | 경계 |
|---|---|
| `TopBar` | Server — 링크 라벨과 배치 |
| `NavLink` | Client leaf — 현재 페이지에 `aria-current` 만 붙인다 |
| `HomeOnly` | Client leaf — 주소가 홈일 때만 children(서버에서 만든 `IdentityIntro`)을 그린다. 인트로는 TopBar 위·셸 밖이라 루트 레이아웃에 있어야 하는데, 레이아웃은 주소를 모른다 |
| `DocumentTabs` | Client — 활성 탭, 방향키, 펼침. 문서 그림은 서버에서 만들어 props 로 받는다 |
| `CoreFeatureList` | Client — 포인터·포커스가 놓인 기능의 미리보기. 그림은 서버에서 만들어 props 로 받는다 |
| `TourExplorer` | Client — URL에서 화면과 기기를 파생(`useSearchParams`, 페이지의 `Suspense` 유지) |
| `InquiryForm` | Client — 제출 결과에 따라 오류·안내·완료 화면을 바꾼다. 문구는 서버 페이지가 풀어 `copy` 로, 완료 뒤 링크는 `doneActions`(서버 렌더)로 내려준다 |
| `ScreenPicture`·`ScreenTile` 과 그 밖의 섹션 | Server — `useTranslations` 로 문자열을 해석해 렌더 |
| `RevealText` | Server-safe 순수 컴포넌트 — 단어를 `--i` 인덱스 span 으로 분해만 하고 애니메이션은 CSS (`.word-in`) 가 담당 |

원칙: Server Component 가 데이터와 children 을 Client Component 에 props 로 내려준다. Client 안에서 다시 Server 를 import 하는 것은 불가능하므로, Client → Server 의존이 생기면 경계 설계가 잘못된 것이다.

### 시간·난수 등 클라이언트-의존 값

`new Date()`, `Math.random()`, `window.*` 처럼 서버·클라이언트 값이 달라질 수밖에 없는 값은 **`useSyncExternalStore` + 고정폭 placeholder** 패턴을 쓴다.

- `getServerSnapshot` 은 플레이스홀더 문자열(예: `"——.——.—— · ——:—— KST"`) 을 반환해 SSR 출력과 첫 하이드레이션 결과를 일치시킨다.
- `getClientSnapshot` 이 실제 값을 반환하며, 구독은 interval / event listener 로 notify.
- `useState + useEffect` 로 초기값을 업데이트하는 구식 패턴은 금지 (hydration flash, setState-in-effect 린트 경고).
- 래핑 요소에는 `suppressHydrationWarning` 을 붙여 의도된 불일치임을 명시.

참고 구현: git 이력의 `components/sections/HeroTimestamp.tsx` (쇼케이스 리디자인에서 제거됨 — 패턴은 유지).

### URL과 투어 상태

- 선택한 화면(`menu`)과 기기(`view=pc|phone`)는 URL이 단일 기준이다. URL을 처음 읽은 뒤 별도 `useState` 로 복제하지 않는다. 그래야 주소 공유·새로고침·뒤로가기·앞으로가기가 같은 화면을 복원한다.
- 정적 투어의 화면 선택은 Next.js가 지원하는 native `history.pushState` 로 바꿔 불필요한 서버 요청을 피한다. 현재 URL에서 필요한 파라미터만 고쳐 기존 query와 hash 를 유지한다.
- `view` 가 없으면 방문자의 화면 폭을 따른다. 모르는 값과 옛 파라미터는 오류 없이 기본 화면으로 해석한다.
- 휴대폰 화면이 없는 메뉴는 PC 화면으로 보인다. URL의 `view` 는 그대로 두어, 다음 메뉴에서 고른 기기가 이어진다.
- `useSearchParams` 는 별도 reader 안에 두고 기존 `Suspense` fallback 을 유지한다. URL 변화를 effect로 다시 선택 state에 복사하지 않는다.
- 스냅샷은 같은 출처의 정적 HTML이라 iframe 안의 링크 클릭을 부모가 받아 URL로 바꾼다(`TourFrame`). 투어에 있는 화면만 받고, 나머지는 브라우저에 맡긴다. iframe 에 직접 이동시키면 메뉴 표시와 어긋난다.
- 화면 메타데이터의 모양은 `tourView.ts` 의 타입이 정한다. 서버의 `tourData` 가 아이콘까지 만들어 넘기므로 클라이언트는 메시지와 아이콘 목록을 import 하지 않는다.

### 루트 레이아웃에 홈 화면을 둘 때

- **`app/page.tsx` 는 문서 맨 위에 놓인 1px 요소로 시작한다. 지우지 않는다.** Next 라우터는 이동 뒤 페이지의 첫 요소로 스크롤하고, 그 요소가 이미 보이면 움직이지 않는다. 인트로가 레이아웃에 있어 히어로가 한 화면 아래로 밀리므로, 이 요소가 없으면 로고로 홈에 왔을 때 인트로를 건너뛰거나 중간에 멈춘다.
- 레이아웃의 이미지는 `<img>` 가 아니라 `next/image` 로 그린다. 서버가 그린 `<img>` 는 React 가 preload 로 알리므로, 그 이미지를 보여 주지 않는 페이지도 내려받는다.

### 폼과 Server Action

- 폼은 Server Action 하나로 만들고 **들어오는 길을 둘** 둔다 (Next 가이드 `forms.md`).
  - JavaScript 가 없으면 `<form action={formAction}>`(`useActionState`)이 같은 주소로 POST 하고, 서버가 결과 화면을 다시 그린다. 이때 액션이 돌려준 입력값을 `defaultValue` 로 넣는다.
  - JavaScript 가 있으면 `onSubmit` 에서 기본 제출을 막고 액션을 직접 호출한다(`useTransition`). React 는 폼 액션이 끝나면 비제어 입력을 비우는데, 직접 호출하면 비우지 않으므로 방문자가 적은 값이 그대로 남는다. 요청이 서버에 닿지 못한 경우(오프라인·배포 교체)도 `catch` 로 받아 오류 페이지 대신 안내 문구로 바꾼다.
- **검증은 서버 한 곳**에서 한다. 폼에는 `noValidate` 를 두고, 액션이 필드별 오류 코드를 돌려준다 — 브라우저마다 다른 기본 말풍선 대신 사이트 문구로 안내하고, 규칙이 두 곳에서 어긋나지 않게 한다.
- 액션의 첫 인자(이전 상태)는 브라우저를 거쳐 오는 값이다. 믿지 않고, 판단에 쓰지 않는다.
- `"use server"` 파일에서 **export 한 함수는 전부 공개 엔드포인트**다. 액션만 export 하고 헬퍼는 파일 안에 두거나 `lib/` 로 옮긴다.
- 클라이언트 폼에서 `lib/data/works.ts` 를 import 하지 않는다 — 메뉴 아이콘이 통째로 딸려 온다. 필요한 링크는 서버에서 렌더해 props 로 넘긴다.

### 리스트 렌더의 key

- 배열 인덱스를 key 로 쓰지 않는다. 의미 있는 식별자(`m.id`, `code` 등) 를 사용.
- `null` 을 끼워 map 하는 sparse 패턴 대신, 요소가 고정 N개라면 sibling 으로 직접 나열한다 (예: 고정 개수의 메타 라벨). CSS pseudo (`before:content-['/'] first:before:content-none`) 로 구분자 처리.

### Modal/Dialog 패턴

네이티브 `<dialog>` + React Context 조합으로 구성한다. backdrop·focus trap·ESC·role 을 직접 구현하지 않는다.

현재 사이트에는 다이얼로그가 없다 (문의 폼 제거). 다시 쓸 때의 구조 (예: git 이력의 `ContactDialog.tsx`):
- `XxxDialogProvider` — Client. `useState<isOpen>`, `open()`, `close()` 를 컨텍스트로 노출. 자식에 `<DialogShell />` 을 `isOpen` 일 때만 마운트.
- `useXxxDialog()` 훅 — `open` 함수 반환. Provider 밖에서 호출 시 throw 해 사용 경계를 강제.
- `XxxTrigger` — Client leaf. `useXxxDialog().open` 을 `onClick` 에 바인딩한 `<button>`. 여러 위치(TopBar / Footer / hero CTA)가 같은 다이얼로그를 열어야 하면 트리거만 여러 개 두고 Provider 는 하나로 유지.
- `DialogShell` — `<dialog ref>` 에 `useEffect` 로 `dialog.showModal()` 호출, cleanup 에서 `document.body.style.overflow` 복원.

핵심 구현 포인트:
- **중앙 정렬**: 네이티브 `<dialog>` 의 UA 스타일(`margin: auto + inset: 0`) 을 Tailwind v4 preflight 가 `margin: 0` 으로 깨버린다. dialog className 에 **`m-auto` 명시 필수**.
- **backdrop 클릭 닫기**: `onClick={e => { if (e.target === ref.current) onClose() }}`. event target 이 dialog 요소 자신이면 backdrop 클릭.
- **ESC 닫기**: 네이티브가 자동. React 측은 `onClose={onClose}` 로 close 이벤트만 받아 `isOpen` 동기화.
- **focus trap / `aria-modal` / `role=dialog`**: `showModal()` 호출 시 브라우저가 자동 부여 — 따로 안 붙인다.
- **닫기 버튼 aria-label**: 다이얼로그 안 `×` 버튼은 메시지 키(예: `closeLabel` → "닫기") 로 둔다.

참고 구현: git 이력의 `components/sections/ContactDialog.tsx` + `ContactTrigger.tsx`.

## 스타일

- Tailwind 유틸리티 우선. `cn()` (clsx + tailwind-merge) 로 조건부 조합.
- 긴 클래스가 반복되면 `components/ui/` 컴포넌트로 추출 (CVA 권장).
- 커스텀 CSS는 `app/globals.css` 의 `@layer` 에만 추가.
- 색/간격/폰트는 `design-system.md` 토큰만 사용.

## 함수 / 파일 길이

- 컴포넌트 파일: 200줄 초과 시 분할.
- 함수: 40줄 초과면 책임이 2개일 가능성이 높다. 분해 검토.
- Props 5개 초과 시 객체로 묶거나 컴포지션 재설계.

## 주석

- 기본은 주석 없음. 이름으로 설명이 끝나야 한다.
- WHY가 비자명할 때만 한 줄. 과거 버그, 외부 제약, 서프라이즈 동작.
- TODO는 `// TODO(이름): 내용` 형식. 기한 없는 TODO는 이슈로 옮길 것.

## Import 순서

1. React / Next
2. 외부 패키지
3. `@/` 내부 모듈 (lib → hooks → components 순)
4. 상대 경로
5. 타입 (`import type`)
6. 스타일

그룹 사이 빈 줄 1개.
