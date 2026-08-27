# skala-vue

skala vue 과제 — Vue 3 + Vite 기반 실시간 날씨 대시보드 종합 실습

## 실행 방법

```sh
npm install
cp .env.example .env   # VITE_OPENWEATHER_API_KEY 값을 채워주세요 (https://openweathermap.org/api)
npm run dev
```

## 기술 스택

Vue 3 (Composition API) · Vue Router · Pinia · Axios · Element Plus · Leaflet · Vite

## 프로젝트 구조

```text
src/
├── main.js, App.vue, router/index.js   # 앱 진입점, 전역 라우팅 설정
├── assets/                              # 전역 CSS (base.css, main.css)
│
├── components/practices/                # Day별 실습(Hands-on) 코드 — 과제 흐름을 그대로 보존
│   ├── basic/                           #   Day1: 이벤트 처리, v-for/v-if, 양방향 바인딩
│   │   └── WeatherMockup.vue            #     Hands-on: Weather Mockup
│   ├── composition/                     #   Day2: Composition API (computed/watch/watchEffect)
│   │   └── WeatherComposition.vue       #     Hands-on: Weather Composition
│   └── component/                       #   Day2: 컴포넌트 분리 (Props/Emits/Slot)
│       ├── WeatherParent.vue            #     Hands-on: Weather Component (상태 보유)
│       ├── SearchBar.vue, WeatherCard.vue, BaseDashboardCard.vue
│
└── weather/                              # Day3~4 종합실습 — "실제 동작하는 날씨 대시보드" 기능 단위 폴더
    ├── api/                              #   Axios 통신 계층
    │   ├── http.js                       #     axios 인스턴스, API 키, 에러 인터셉터
    │   ├── weather.js                    #     OpenWeatherMap Geocoding·Current·Forecast
    │   └── airQuality.js                 #     Open-Meteo 대기질 API (키 불필요, "기타 외부 API" 요구사항)
    ├── store.js                          #   Pinia: 도시 목록·즐겨찾기(localStorage 영속화)·검색
    ├── stores/configStore.js             #   Pinia: 섭씨/화씨 단위 설정 (Weather Store 실습)
    ├── utils/
    │   ├── weatherStatus.js              #     OWM 날씨 코드(id) → 한글 상태 매핑
    │   └── weatherTheme.js               #     날씨 아이콘 → 카드 배경 그라데이션 매핑
    ├── components/                       #   WeatherCard, SearchBar, CityMap(Leaflet), UnitToggler 등
    └── views/                            #   WeatherHomeView, WeatherDetailView, WeatherStatsView, WeatherAboutView
```

`components/practices/`는 Day1~2에서 배운 개념(v-for, 이벤트 수식어, Composition API, Props/Emits)을 하나씩 검증하기 위한 실습 코드를 그대로 남겨둔 것이고, `weather/`는 그 개념들을 모아 실제 OpenWeatherMap API로 동작하는 완성형 대시보드(라우팅·상태관리·통신·UI 라이브러리)로 통합한 결과물입니다. 처음엔 날씨 관련 코드가 `views/`, `store.js` 등 여러 폴더에 흩어져 있었는데, 기능 단위로 한 곳에서 찾을 수 있도록 `src/weather/`로 리팩토링했습니다.

## 과제별 구현 위치

| Hands-on | 경로 | 설명 |
| --- | --- | --- |
| Weather Mockup | `src/components/practices/basic/WeatherMockup.vue` | v-for/v-if, 양방향 바인딩 검색, 이벤트 수식어 |
| Weather Composition | `src/components/practices/composition/WeatherComposition.vue` | computed/watch/watchEffect |
| Weather Component | `src/components/practices/component/` | Props/Emits, Slot 기반 컴포넌트 분리 |
| Weather Router · Store · Axios · UI Library | `src/weather/` | Vue Router(동적 라우트), Pinia(도시 목록·즐겨찾기·단위 설정), Axios(OpenWeatherMap·Open-Meteo), Element Plus |

`src/weather/`는 실제 OpenWeatherMap API로 도시를 검색해 실시간 날씨·5일 예보·대기질(Open-Meteo)·지도(Leaflet)를 보여주는 완성형 대시보드이며, 홈 화면 상단에서 섭씨/화씨 단위를 전환할 수 있습니다.

## 왜 이렇게 했는지 (설계 의도)

- **`src/weather/` feature-folder 구조**: 처음엔 컴포넌트/뷰/스토어가 각자 `components/`, `views/`, `stores/` 최상위 폴더에 흩어져 있었는데, 날씨 기능만 따로 떼어보거나 수정하려니 파일을 여기저기 오가야 했다. 기능 하나가 필요로 하는 API·상태·컴포넌트·뷰를 한 폴더 안에서 완결시키면 유지보수가 쉬워질 거라 판단해 재구성했다.
- **날씨 상태를 `description`(자연어) 대신 `weather[0].id`(숫자 코드)로 판단**: OpenWeatherMap의 한글 설명 필드는 번역 품질이 들쭉날쭉해서 그대로 노출하기엔 부적절했다. 코드값은 API 스펙상 고정되어 있어, 우리 쪽에서 직접 매핑 테이블을 만드는 게 더 신뢰할 수 있는 방식이라 생각했다.
- **Toss 스타일 디자인 시스템 적용**: 과제 요구사항인 "외부 UI 라이브러리 적용(Element Plus)"은 만족했지만 기본 스타일이 밋밋해서, 실제 서비스처럼 보이도록 CSS 커스텀 프로퍼티(`--toss-*`)로 색상·라운드·그림자 토큰을 만들고 Element Plus 컴포넌트에도 같은 톤을 입혔다.
- **즐겨찾기 카드(1열)와 일반 카드(2열 그리드) 분리**: 등록 도시가 많아지면 스크롤이 길어지는 문제가 있어, 자주 보는 도시는 즐겨찾기로 고정해 큰 카드로, 나머지는 2열 그리드로 압축해 한눈에 더 많이 보이게 했다.
- **지도(Leaflet) 통합**: OpenWeatherMap이 자체 Weather Maps 타일 레이어(구름·강수 등)를 제공한다는 걸 확인하고, 별도 유료 지도 API(네이버 지도 등, 해외 도시 미지원 문제도 있었음) 대신 Leaflet + OpenStreetMap 베이스에 OWM 타일을 얹는 방식을 택했다.
- **섭씨/화씨 단위를 별도 Pinia 스토어(`configStore.js`)로 분리**: 도시 목록을 관리하는 `store.js`와 책임을 분리해, "단위 설정"이라는 전역 UI 상태만 독립적으로 관리하도록 했다. 여러 컴포넌트(카드, 상세 페이지)에서 같은 변환 로직(`convertTemp`)을 재사용할 수 있다.

## 배포

```sh
npm run build
```

Vercel에 Import 후 환경 변수 `VITE_OPENWEATHER_API_KEY`를 등록하면 별도 설정 없이 배포됩니다.

배포 링크: _추가 예정_

## Lint

```sh
npm run lint
```

## 트러블슈팅

- **환경변수가 적용되지 않던 문제**: API 키를 `.env.example`에 잘못 입력해 발생. Vite는 `.env`만 실제 값으로 읽고 `.env.example`은 값이 채워지지 않은 템플릿 용도로만 쓴다는 걸 확인 후 `.env`로 옮겨서 해결.
- **검색 UX 혼란**: 목록을 필터링하는 검색창과 실제 API로 새 도시를 조회하는 검색창이 분리되어 있어 헷갈렸음. `SearchBar.vue` 하나로 합쳐서 입력 중에는 목록 필터(`update-query`), Enter/검색 버튼 클릭 시에는 OpenWeatherMap API 조회(`search-submit`)가 되도록 이벤트를 분리해 해결.
- **아이콘이 삭제/즐겨찾기 버튼과 겹치는 문제**: 날씨 아이콘에 준 음수 마진 때문에 카드 우측 상단의 ★/✕ 버튼과 겹쳐 보였음. 아이콘 마진을 양수로 바꾸고, 버튼 배경을 불투명한 흰색 + `box-shadow`로 바꿔 항상 위에 보이도록 수정.
- **날씨별 그라데이션 톤 조정**: 처음엔 색이 너무 연해서 잘 안 보였고, 진하게 바꾸니 이번엔 채도가 과했음. 여러 번 조정 끝에 처음의 파스텔 톤 그라데이션으로 되돌림.
- **통계 화면에서 최고/최저 기온 카드의 이동 경로 오류**: 처음엔 클릭 시 무조건 홈으로 이동하게 했는데, 실제로는 해당 도시 상세 페이지로 가는 게 맞아서 `router.push('/weather/:cityId')`로 수정. "등록된 도시 수" 카드만 홈으로 이동.
- **OpenWeatherMap 한글 설명 필드의 부정확한 표현("온흐림" 등)**: `description` 필드를 그대로 쓰면 어색한 표현이 섞여 나왔음. 원인은 OWM 자체 한글 번역 품질 문제였고, 안정적인 숫자 코드인 `weather[0].id`를 기준으로 직접 매핑 테이블(`weatherStatus.js`)을 만들어 해결.
- **GitHub 원격 저장소와의 병합 충돌**: 로컬에서 새로 `git init`한 프로젝트를 이미 커밋이 하나 있는 원격 저장소에 연결하면서 `README.md`가 충돌. `git merge origin/main --allow-unrelated-histories`로 병합 후 두 버전의 내용을 합쳐서 해결.

## 배운점

- Vite에서는 `.env` 계열 파일 로딩 규칙(`.env` vs `.env.example` vs `.env.*.local`)을 정확히 알아야 실수 없이 API 키를 관리할 수 있다.
- 외부 API 응답(특히 다국어 설명 필드)은 그대로 신뢰하지 말고, 안정적인 코드 값(ID) 기준으로 우리 쪽에서 매핑을 만드는 게 더 견고하다.
- 컴포넌트를 Props/Emits로 쪼갤 때, 이벤트 이름을 목적에 맞게 세분화(`update-query` vs `search-submit`)하면 UX 혼란을 줄일 수 있다.
- CSS 커스텀 프로퍼티(`--toss-*`)로 디자인 토큰을 만들어두면, 이후 톤 조정 같은 반복적인 스타일 수정이 훨씬 쉬워진다.
- feature-folder 구조(`src/weather/`)로 관련 코드를 한 곳에 모아두면 이후 유지보수나 재사용이 편해진다는 걸 리팩토링하면서 체감했다.

## 느낀점

- (직접 작성 예정)
