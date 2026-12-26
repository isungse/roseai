# Design System

색상·타이포그래피·스페이싱·모션 토큰. **이 문서에 정의된 값만 사용한다.** 임의의 hex/px 값 금지.

## 토큰 정의 위치 (Tailwind v4)

**단일 신뢰 소스**: `app/globals.css` 의 `@theme` 블록.
- `tailwind.config.ts` 는 사용하지 않는다 (v4 기본 방식).
- 색상 hex 와 폰트 스택을 `@theme` 에 직접 선언한다. 별도의 `styles/tokens.css` 를 두지 않는다 (DRY).
- 인라인 스타일에서 토큰이 필요할 때는 Tailwind v4 가 자동 노출하는 `var(--color-ink)`, `var(--color-hair)` 등을 그대로 사용한다.
- 결과: 컴포넌트는 `bg-brand`, `text-ink`, `border-hair` 같은 Tailwind 클래스만 사용. `bg-[var(...)]` 임의 사용 금지.

### `globals.css` 변경 시 캐시·서버 재기동

`app/globals.css` 의 **어떤 변경**도 Turbopack HMR 로 즉시 반영되지 않는다 — `@theme` 토큰뿐 아니라 **신규 CSS 룰 추가**도 동일. 변경 후:

1. dev 서버 재기동.
2. 그래도 새 룰이 브라우저 stylesheet 에 없으면 (`document.styleSheets` 로 확인) `.next/` 디렉토리 삭제 후 재기동.

이유: Tailwind v4 의 `@import "tailwindcss"` 가 빌드 시점에 CSS 를 한 번 컴파일하고, Turbopack 의 컴포넌트 HMR 은 `className` 변경만 반영. `globals.css` 룰 추가는 빌드 출력에 포함되어 재컴파일이 필요하며 캐시가 옛 컴파일을 잡고 있을 수 있다.

증상 진단: 새 selector 가 적용되지 않을 때 — DOM 의 `getComputedStyle` 로는 적용 안 됨이 확인되지만, 파일은 정확히 저장된 상태. 이때 위 절차로 해결.

## 색상

원본 ROSE-AI 랜딩의 Swiss minimalist 팔레트를 그대로 이관. 다크모드는 차기 마일스톤.

| 토큰 (CSS var) | Tailwind alias | 값 | 용도 |
|---|---|---|---|
| `--color-ink` | `ink` | `#000000` | 기본 텍스트·테두리 강조 |
| `--color-paper` | `paper` | `#FFFFFF` | 페이지 배경 |
| `--color-brand` | `brand` | `#E03131` | ROSE 레드 포인트. 본문 크기 글자는 흰 배경 위에서만 |
| `--color-g50` | `g50` | `#F4F4F4` | 흰 타일을 담는 섹션 배경 |
| `--color-g500` | `g500` | `#737373` | 서브 텍스트 |
| `--color-copy` | `copy` | `#525252` | 긴 소개 본문과 회색 배경 위 본문 |
| `--color-hair` | `hair` | `#E5E5E5` | 얇은 구분선 |

`@theme` 예시:

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-brand: #e03131;
  --color-g50: #f4f4f4;
  --color-g500: #737373;
  --color-copy: #525252;
  --color-hair: #e5e5e5;
}
```

## 타이포그래피

폰트 스택 — 모두 `app/layout.tsx` 에서 통합 로드. CDN 링크/`<link rel="stylesheet">` 금지.

- **Inter** — `next/font/google`. 라틴 문자와 display 폰트. **variable font — weight 배열을 지정하지 않는다**, `next/font` 가 전 축(100–900)을 로드한다.
- **JetBrains Mono** — 로고의 `WORKS` 한 곳에만 쓴다. **다섯 글자 · 굵기 600 만 담은 1 KB 파일**을 `next/font/local` 로 로드한다(`app/fonts/JetBrainsMono.wordmark.woff2`).
  라틴 전체(40 KB)는 모든 페이지에서 첫 그림보다 먼저 내려와 그림을 늦췄다(2026-12-25). `.mono` 로 다른 글자를 쓰려면 `app/fonts/subset.mjs` 의 글자부터 늘린다 — 없는 글자는 Pretendard 로 보인다.
- **Pretendard Variable** — `npm i pretendard` → **사이트가 쓰는 글자만 남긴 서브셋**을 `next/font/local` 로 로드. 한국어 본문 우선.
  - 경로: `app/fonts/PretendardVariable.subset.woff2` (약 100 KB, 굵기 축 전부 유지). 원본(`node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2`)은 2 MB 라 모든 페이지에 preload 되면 모바일 LCP 가 13초까지 밀렸다(2026-10-28 W9 Lighthouse).
  - 문구를 바꾸면 `npm run font:subset` 으로 다시 만든다(`app/fonts/subset.mjs` — `messages/`·`app/`·`components/`·`lib/` 의 글자 + 출력 가능한 ASCII). `messages/ko.json` 에 서브셋에 없는 글자가 있으면 `lib/fonts.ts` 가 빌드를 멈춘다 — 시스템 폰트로 조용히 바뀌는 글자를 배포하지 않는다.
  - `public/fonts/` 로 복사하지 말고 로컬 import 로 번들링. 자체 호스팅으로 CLS·개인정보·오프라인 빌드 모두 해결.
- 세 폰트 모두 CSS 변수로 노출 (`--font-inter`, `--font-mono`, `--font-pretendard`) 해서 `@theme` 에서 참조.

```css
@theme {
  --font-sans: var(--font-pretendard), var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-mono-jetbrains), ui-monospace, monospace;
  --font-display: var(--font-inter), var(--font-pretendard), sans-serif;
}
```

한국어 소개 본문과 제목은 Pretendard 를 먼저 사용한다. `font-display` 는 Inter 우선이며, 폰트 역할은 CSS 변수로 선택한다.

**입력 글자는 `font-input`(시스템 글꼴).** 방문자가 적는 글자는 어떤 한글이든 올 수 있는데 Pretendard 는 사이트 문구만 남긴 서브셋이라, 그대로 두면 한 단어 안에서 두 글꼴이 섞인다. `input`·`textarea`·`select` 와, 방문자가 적은 값을 되보여 주는 자리에는 `font-input` 을 쓴다.

| 토큰 | 크기 | Line-height | 용도 |
|---|---|---|---|
| `text-identity` | 40–96 (6.4vw) | 1.14 | 정체성 인트로의 문장 |
| `text-identity-line` | 20–34 (2.1vw) | 1.3 | 정체성 인트로의 작은 줄 |
| `text-identity-name` | 14–17 (1.1vw) | 1.5 | 정체성 인트로의 제품명 |
| `text-display` | 56 | 1.05 | 큰 display 문구 |
| `text-intro` | 48 | 1.4 | 데스크톱 소개 히어로 |
| `text-section` | 36 | 1.35 | 소개 섹션 제목 |
| `text-h1` | 40 | 1.15 | 섹션 타이틀 |
| `text-h2` | 32 | 1.2 | 서브 섹션 |
| `text-h3` | 24 | 1.3 | 카드 타이틀 |
| `text-body-lg` | 18 | 1.6 | 리드 문단 |
| `text-body` | 16 | 1.6 | 본문 |
| `text-sm` | 14 | 1.5 | 캡션/메타 |
| `text-xs` | 12 | 1.4 | 레이블/배지 |

- `text-identity*` 셋만 창 폭을 따라 커진다 — 창 전체를 채우는 사진 위의 글자라 단계로 끊으면 중간 폭에서 사진과 크기가 어긋난다. 다른 글자는 고정 크기를 쓴다.
- 한국어는 `word-break: keep-all; overflow-wrap: anywhere;` 기본 적용.
- 숫자 조판은 `tabular-nums` 유틸 사용.

## 스페이싱

Tailwind 기본 스케일 (4px grid) 만 사용. 섹션 세로 리듬은 다음 값으로 통일:

- 섹션 수직 패딩: `py-16 md:py-20 lg:py-28`.
- 가로 폭과 좌우 여백은 **`shell` 유틸리티 하나**가 정한다 (아래 "셸" 절). 좁은 독해 영역은 `max-w-prose`·`max-w-3xl`.
- 여러 줄이 되는 리드와 본문에는 `text-pretty`, 가운데 정렬 리드에는 `text-balance` — 마지막 줄에 한 단어만 남지 않게 한다.

### 셸

`shell` (`app/globals.css` 의 `@utility`) 이 사이트의 유일한 너비 제어 지점이다: 최대 1360px, 가운데 정렬, 좌우 여백 24px(`md` 이상 40px).

- **섹션은 창 끝에서 끝까지 칠하고, 내용만 셸에 담는다** — `<section className="bg-g50"><div className="shell py-16 …">`. 넓은 모니터에서 페이지가 가운데 떠 있는 종이처럼 보이지 않는다.
- 인트로·TopBar·모든 섹션·Footer 가 같은 셸을 쓰므로 왼쪽 끝이 한 세로선에 선다. 컴포넌트 안에 `mx-auto max-w-…` 로 다른 폭을 만들지 않는다.
- 셸보다 넓어지는 것은 둘이다: 창 전체를 채우는 정체성 인트로 사진과, 1600px 이상에서 투어의 제품 창(`tour-stage`).
- 섹션 배경은 흰색과 `g50` 을 번갈아 쓴다. 타일은 흰색이므로 `g50` 섹션에 놓는다. 검정 바탕은 홈 끝의 투어 안내 하나다.

### Sticky TopBar 클리어런스

TopBar 는 `md` 이상에서 한 줄(64px), 휴대폰에서 로고 56px + 기능 메뉴 44px 두 줄이며 sticky 오프셋은 `top-0`. 다섯 기능과 투어가 어느 폭에서도 스크롤 없이 한눈에 보인다. 앵커에는 그 높이보다 큰 scroll margin(`scroll-mt-28 md:scroll-mt-16`)을 둔다.

### 소개 화면 구성

- 홈은 정체성 인트로 → 히어로 → 새로 더한 기능 → 결재가 끝난 문서 → 매일 쓰는 다섯 기능 → 제품 근거 → 투어 안내 순서다. 도입 문의를 메뉴에 보일 때는 그 아래에 문의 밴드(`g50`)가 붙는다(`inquiry.md`). 전체 메뉴의 세부 항목은 투어에서만 보인다. 이유는 `content.md`.
- 정체성 인트로의 사진 위 글자에는 그늘(`identity-shade`)을 깐다: 메뉴 뒤의 위쪽 띠와 문장 뒤의 아래쪽 그늘. **글자 뒤에만 깔고 나머지 사진은 가리지 않는다** — 정지점은 px 로 잡는다. 글자 높이는 창이 커져도 그대로라, 퍼센트로 잡으면 휴대폰에서 화면 대부분이 어두워진다. 사진이나 `object-position` 을 바꾸면 글자 뒤 밝기가 창 크기마다 달라지므로 대비를 다시 잰다(`accessibility.md`). 담는 내용은 `content.md`.
- **기능 하나 = 타일 하나**(`ScreenTile`): 제목 → 본문 → 투어 링크 → 화면. 배치는 `half`(12칸 중 6칸) · `top`(전체 폭, 글 아래 그림) · `split`(글과 그림 반반) · `side`(글 1 : 그림 2) 네 가지뿐이다. 그림이 작아져 글자를 읽을 수 없는 폭에서는 `side` 를 위아래로 쌓는다.
- 기능 상세는 화면 전체 → 타일 → 글로 충분한 것(`NoteList`) → 다른 기능 순서다. 탭 뒤에 화면을 숨기지 않는다 — 스크롤만으로 다 보여야 한다.
- 완결 문서(`DocumentTabs`)만 탭을 쓴다. 한 장이 길어서 다섯 장을 펼치면 페이지가 문서에 묻힌다. 휴대폰에서는 접어 두고 「문서 끝까지 보기」로 편다.

## Radius / Shadow

| 토큰 | 값 | 용도 |
|---|---|---|
| `rounded-sm` | 6px | 배지, 인풋 |
| `rounded-md` | 10px | 버튼, 카드 |
| `rounded-lg` | 16px | 섹션 카드 |
| `rounded-2xl` | 24px | 히어로 패널 |

반경은 위 값을 `globals.css` 의 `--radius-sm/md/lg/2xl` 에 명시한다. Tailwind 기본값과 문서값이 다르게 적용되지 않게 한다. 그림자는 `shadow-sm`, `shadow-md`, `shadow-lg` 만 사용한다.

## 버튼 · 입력

- 버튼 모양은 `components/ui/buttonStyles.ts` 의 `buttonClass()` 한 곳에서 나온다 — 이동(`ButtonLink`)과 제출(`<button>`)이 같은 모양을 쓴다. 변형은 `primary`(브랜드 레드) · `secondary`(헤어라인) · `inverse`(인트로 사진 위 — 흰 테두리), 크기는 `md`(48px) · `sm`(40px, 인트로와 상단 바).
- 입력은 `rounded-sm` · `border-hair` · 흰 배경, 포커스는 `border-brand` + `ring-1 ring-brand`, 오류는 `border-brand` 와 아이콘이 붙은 문장. 글자는 16px 이상으로 둔다(모바일 브라우저가 작은 입력 글자에서 화면을 확대한다).
- 오류 문장(브랜드 레드)은 흰 배경에서만 쓴다 — `g50` 위에서는 대비가 4.5:1 아래로 떨어진다. 그래서 양식은 흰 카드에, 안내문만 `g50` 상자에 둔다.
- **`cn()` 과 커스텀 글자 크기**: tailwind-merge 는 `text-body`·`text-h3` 같은 커스텀 크기를 색으로 읽어 `text-ink` 와 함께 넘기면 한쪽을 지운다. 크기와 색이 함께 든 문자열은 `cn()` 에 넣지 않고 그대로 이어 붙인다.

## 모션

- 기본 duration: `150ms` (마이크로), `250ms` (표준), `400ms` (레이아웃)
- Easing: `cubic-bezier(0.2, 0.8, 0.2, 1)` (= `ease-out-quint` 대용)
- `prefers-reduced-motion: reduce` 시 transform/opacity 외 모션 제거
- 정체성 인트로의 등장(글자 1.1–1.4초, 사진 확대 5초)만 위 duration 의 예외다. 한 번만 재생하고 5초 안에 멈춘다.

## Breakpoint

Tailwind 기본 (`sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536`). 커스텀 추가 금지.

## 아이콘

Lucide 단일 세트. 크기는 `16/20/24` 3단계만. `stroke-width={1.75}` 기본.

## 다크모드

`class` 전략. `<html class="dark">` 토글. 시스템 prefers-color-scheme 으로 초기값 결정하고 사용자 선택은 localStorage에 저장.

## 이미지 에셋 파이프라인

### 제품 화면 표시

- **실제 크기에 가깝게 보인다.** 화면 전체를 줄여 넣지 말고, 그 기능이 일어나는 부분을 놓일 자리 폭에 맞춰 잘라 찍는다. 글자를 읽을 수 없는 축소 화면은 아무것도 설명하지 못한다. 화면 전체는 각 페이지의 히어로 한 곳에서만 보인다.
- **휴대폰에는 휴대폰 화면을 보인다.** PC 화면을 줄이지 않고 같은 곳을 휴대폰 레이아웃으로 찍은 `-m` 파일을 `<picture>` 로 바꿔 보낸다 (`ScreenPicture`). PC 에만 있는 화면은 글에서 말하는 열만 잘라 `-m` 을 만든다. 휴대폰에서 실제 크기의 0.6배 아래로 줄어드는 그림은 다시 자른다.
- **목록의 제목 열이 눌린 화면을 쓰지 않는다.** 제품은 창이 좁으면 제목 열을 몇 글자 폭까지 줄인다. 투어는 제품에 언제나 1280px 이상의 창을 주고, 자리가 좁으면 창을 좁히지 않고 통째로 축소한다. 0.6배보다 작아지면 축소를 멈추고 옆으로 밀게 한다.
- `lib/works/pictures.ts` 가 모든 화면 파일을 static import 한다. 치수는 거기서 읽고, 파일이 빠지면 빌드가 멈춘다. 투어 스냅샷 주소는 `lib/works/snapshots.ts` 가 같은 방식으로 확인한다.
- 나란히 놓이는 두 타일의 그림은 높이를 맞춰 자른다. 어긋나면 짧은 쪽 글과 그림 사이에 빈자리가 생긴다.
- 화면을 고치려면 스냅샷 파이프라인에서 다시 찍는다. 공개 이미지를 손으로 자르거나 다시 압축하지 않는다.

### 자산 제작

- **생성**: Higgsfield MCP 로 직접 생성 가능. 계정이 무료 플랜이면 GPT Image 2.5 · Recraft 는 "Requires basic plan or higher" 로 거부되고 **Google Nano Banana Pro** (`nano_banana_pro`, 1:1, 2k, 2048² 출력, 후보 2장 ≈ 소액 크레딧) 가 동작한다. 후보는 스크래치패드에 내려받아 사용자에게 보내고, 사용자가 외부(ChatGPT 등)에서 편집한 뒤 Downloads 에 저장한 파일을 최종본으로 쓴다 — 편집본은 1254² 로 줄어 돌아오는 경우가 많다.
- 원본은 생성 도구에서 받은 PNG (사용자 Downloads 폴더). 저장소에는 **정사각 JPEG q86** 만 커밋한다 (창 전체를 채우는 정체성 인트로 사진만 16:9 그대로). `next/image` 가 AVIF/WebP 로 재인코딩하므로 원본 PNG(2–5MB) 는 커밋하지 않는다.
- 파일명: 제품 화면은 `public/images/works/<묶음>/<이름>.jpg`, 휴대폰용은 같은 이름에 `-m` (묶음 = `home`·`new`·`forms`·`core`·기능 slug). 공유 카드 아트워크는 `public/images/home-hero.jpg`, 정체성 인트로 사진은 `public/images/intro-desk.jpg`. 사진 에셋을 다시 쓰게 되면 `<용도>-<번호>-<키>.jpg` 처럼 파일명만 보고 쓰임을 알 수 있게 짓고, 순서를 바꿀 때 데이터의 `src` 만 바꾸지 말고 `git mv` 로 파일도 함께 옮긴다.
- 해상도: 원본 짧은 변이 1600 이상이면 1600² 로 리사이즈, 그보다 작으면 (예: 16:9 1672×941 원본 → 941²) **업스케일하지 않고 짧은 변 크기 그대로** 둔다. 카드 최대 렌더 폭이 460px(2x DPR 920px) 이라 900px 대 소스로 충분하고, 업스케일은 픽셀 정보 없이 파일만 키운다. **정체성 인트로 사진만 3840×2160** 이다 — 창 전체를 채워서 2048px 원본은 32인치 모니터에서 1.3–2배로 늘어나 흐려진다. 생성 도구의 4K 확대본에서 밝기(세부)만 쓰고 색은 원본에서 가져온다. 확대본은 어두운 머리카락에 초록 얼룩을 만들었다.
- 크롭: 정사각 원본은 그대로, 16:9 원본은 기계적 중앙 크롭 대신 **인물이 왼쪽 1/3, 시선 방향으로 배경(스카이라인·호수) 이 열리도록** 가로 오프셋(0.5 = 중앙, 보통 0.55–0.6) 을 정한다. 후보 오프셋 3–4개를 콘택트 시트 한 장으로 비교한 뒤 확정.
- 변환은 Python Pillow: `Image.open().convert("RGB")` (생성 도구 메타데이터 제거) → `crop` → `save(quality=86, optimize=True, progressive=True)`. PowerShell `System.Drawing` 도 되지만 WebP 원본은 읽지 못한다.
- **AI 생성 표식은 되살린다.** 생성 도구의 PNG 에는 AI 로 만들었다는 표식(C2PA)이 들어 있을 수 있고, 변환하면 다른 메타데이터와 함께 사라진다. 도구 약관에 생성 표식을 지우지 말라는 조항이 있으므로 JPEG 에 XMP `Iptc4xmpExt:DigitalSourceType` = `http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia` 를 넣는다. `next/image` 가 만드는 AVIF/WebP 에는 이 표식이 남지 않는다.
- **같은 파일명으로 이미지를 교체하면 브라우저가 옛 `/_next/image` 결과를 계속 보여줄 수 있다.** dev 의 최적화 응답은 `max-age=0, must-revalidate` 지만 Browser pane 은 재검증 없이 캐시를 재사용한 사례가 있음. 서버 측 옵티마이저 캐시는 Next 16 dev 에서 **`.next/dev/cache/images`** 에 있고 (`.next/cache/images` 아님) 파일 교체를 정상 감지한다 — 서버 문제가 아니다. **판정법**: `Invoke-WebRequest "http://localhost:3000/_next/image?url=…&w=640&q=75" -Headers @{Accept='image/jpeg'}` 로 서버 응답을 직접 받아 로컬 파일과 32×32 썸네일 픽셀 차이로 비교 (일치 ≈ 1, 불일치 ≈ 200+). 브라우저 쪽 잔상은 `fetch(url, {cache:'reload'})` 를 **srcset 의 모든 폭**에 대해 실행한 뒤 새로고침. 프로덕션은 파일 ETag 가 바뀌어 새 이미지가 서빙되며 같은 판정법으로 확정 가능.
