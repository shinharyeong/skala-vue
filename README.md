# skala-vue

skala vue 과제 : Vue 3, Vite 날씨 대시보드 종합 실습

## 실행 방법

```sh
npm install
cp .env.example .env   # VITE_OPENWEATHER_API_KEY 값을 채워주세요 (https://openweathermap.org/api)
npm run dev
```

## 기술 스택

Vue 3,  Vue Router, Pinia, Axios, Element Plus, Leaflet, Vite

## 프로젝트 구조

```text
src/
├── main.js, App.vue, router/index.js   # 앱 진입점, 전역 라우팅 설정
├── assets/                              # 전역 CSS (base.css, main.css)
│
├── components/practices/                # Hands-on 코드 
│   ├── basic/                           #   이벤트 처리, v-for/v-if, 양방향 바인딩
│   │   └── WeatherMockup.vue            #     Hands-on: Weather Mockup
│   ├── composition/                     #   Composition API (computed/watch/watchEffect)
│   │   └── WeatherComposition.vue       #     Hands-on: Weather Composition
│   └── component/                       #   컴포넌트 분리 (Props/Emits/Slot)
│       ├── WeatherParent.vue            #     Hands-on: Weather Component (상태 보유)
│       ├── SearchBar.vue, WeatherCard.vue, BaseDashboardCard.vue
│
└── weather/                              # Hands-on: Weather Router · Store · Axios · UI Library 종합실습 폴더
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

`components/practices/`는 슬라이드의 개별 Hands-on(Weather Mockup·Composition·Component)에서 배운 개념(v-for, 이벤트 수식어, Composition API, Props/Emits)을 하나씩 검증하기 위한 실습 코드를 그대로 남겨둔 것이고, `weather/`는 그 개념들을 모아 실제 OpenWeatherMap API로 동작하는 완성형 대시보드(Hands-on: Router·Store·Axios·UI Library)로 통합한 결과물입니다. 처음엔 날씨 관련 코드가 `views/`, `store.js` 등 여러 폴더에 흩어져 있었는데, 기능 단위로 한 곳에서 찾을 수 있도록 `src/weather/`로 리팩토링했습니다.

## 과제별 구현 위치

| Hands-on | 경로 | 설명 |
| --- | --- | --- |
| Weather Mockup | `src/components/practices/basic/WeatherMockup.vue` | v-for/v-if, 양방향 바인딩 검색, 이벤트 수식어 |
| Weather Composition | `src/components/practices/composition/WeatherComposition.vue` | computed/watch/watchEffect |
| Weather Component | `src/components/practices/component/` | Props/Emits, Slot 기반 컴포넌트 분리 |
| Weather Router · Store · Axios · UI Library | `src/weather/` | Vue Router(동적 라우트), Pinia(도시 목록·즐겨찾기·단위 설정), Axios(OpenWeatherMap·Open-Meteo), Element Plus |

`src/weather/`는 실제 OpenWeatherMap API로 도시를 검색해 실시간 날씨·5일 예보·대기질(Open-Meteo)·지도(Leaflet)를 보여주는 완성형 대시보드이며, 홈 화면 상단에서 섭씨/화씨 단위를 전환할 수 있습니다.

## 왜 이렇게 했는지 (설계 의도)

- **`src/weather/` feature-folder 구조**: 처음엔 컴포넌트/뷰/스토어가 각자 `components/`, `views/`, `stores/` 최상위 폴더에 흩어져 있었는데, 날씨 기능만 따로 떼어보거나 수정하려니 파일을 여기저기 오가야 했다. 기능 하나가 필요로 하는 API, 상태, 컴포넌트, 뷰를 한 폴더 안에서 완결시키면 유지보수가 쉬워질 거라 판단해 재구성했다.
- **Toss 스타일 디자인 시스템 적용**: 과제 요구사항인 "외부 UI 라이브러리 적용(Element Plus)"은 만족했지만 기본 스타일이 밋밋해서, 실제 서비스처럼 보이도록 Element Plus 컴포넌트에도 같은 톤을 입혔다.
- **즐겨찾기 카드(1열)와 일반 카드(2열 그리드) 분리**: 등록 도시가 많아지면 스크롤이 길어지는 문제가 있어, 자주 보는 도시는 즐겨찾기로 고정해 큰 카드로, 나머지는 2열 그리드로 압축해 한눈에 더 많이 보이게 했다.
- **지도(Leaflet) 통합**: OpenWeatherMap이 자체 Weather Maps 타일 레이어를 제공한다는 걸 확인하고, 별도 유료 지도 API(네이버 지도 등, 해외 도시 미지원 문제도 있었음) 대신 Leaflet + OpenStreetMap 베이스에 OWM 타일을 얹는 방식을 택했다.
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

## 배운점

### Vue 문법 / 반응형

- `v-for`에 반드시 고유한 `:key`를 줘야 하는 이유를 체감했다. `WeatherMockup.vue`에서 도시 목록을 렌더링할 때 `key`가 없거나 index를 쓰면 목록이 추가/삭제될 때 엉뚱한 DOM이 재사용돼 상태가 꼬일 수 있다.
- `v-if`(조건부로 DOM 자체를 제거/생성)와 `v-show`(CSS로 숨김)는 비용이 다르다는 걸 배웠고, 자주 토글되는 UI(단위 전환 등)에는 `v-show`가, 조건이 잘 안 바뀌는 곳(로딩/에러/빈 상태 분기)에는 `v-if`가 더 적합하다는 기준을 세웠다.

### Composition API

- `watch`는 "감시 대상이 정해져 있고, 바뀌기 전/후 값을 비교해야 할 때"(`WeatherComposition.vue`의 `selectedCityInfo` 감시), `watchEffect`는 "내부에서 참조하는 반응형 값이 뭔지 몰라도 즉시 실행 + 자동 추적이 필요할 때" 쓴다는 차이를 실습으로 이해했다.
- `<script setup>`을 쓰면 컴포넌트 옵션(`components`, `props`, `emits` 선언)을 매번 반환할 필요 없이 top-level 변수/함수가 곧바로 템플릿에 노출된다는 점이 코드량을 크게 줄여줬다.

### 컴포넌트 설계 (Props/Emits/Slot)

- 데이터는 위에서 아래로(Props), 이벤트는 아래에서 위로(Emits)라는 단방향 흐름 원칙을 `WeatherParent.vue → WeatherCard.vue/SearchBar.vue` 구조로 만들었다. 자식이 부모 상태를 직접 변경하지 않고 항상 emit으로 "요청"만 하니, 상태가 어디서 바뀌는지 추적하기 쉬웠다.

### Vue Router

- 동적 라우트(`/weather/:cityId`)와 `useRoute().params`로 URL 파라미터를 읽는 법, `router.push()`를 통한 프로그래매틱 네비게이션(상세보기 버튼, 통계 화면의 최고/최저 기온 카드 클릭)을 실습했다.
- 라우트 컴포넌트를 `() => import(...)`로 지연 로딩하면 초기 번들 크기를 줄일 수 있다는 것과, `path: '/:pathMatch(.*)*'` catch-all 라우트를 마지막에 둬야 없는 경로 접근 시 404 페이지(`NotFoundView.vue`)로 안내할 수 있다는 걸 배웠다.

### Pinia

- `defineStore`의 setup-store 문법(`() => { ... return {...} }`)이 Composition API와 동일한 멘탈모델(ref/computed/함수)로 스토어를 짤 수 있게 해준다는 걸 배웠다.
- Pinia 상태를 `localStorage`와 동기화(즐겨찾기 영속화)하려면 상태 변경 시점마다 직접 저장하거나 `watch`로 감시해 저장해야 한다는 것을 확인했다.

### Axios

- Axios 인스턴스를 `http.js`에 분리하고 baseURL/공통 에러 처리를 인터셉터로 묶어두면, 여러 API 모듈(`weather.js`, `airQuality.js`)에서 반복 코드 없이 재사용할 수 있다는 걸 배웠다.
- 예보(Forecast)와 대기질(Air Quality)처럼 서로 독립적인 API를 `Promise.allSettled`로 병렬 호출하면, 한쪽이 실패해도 나머지는 정상적으로 화면에 반영할 수 있다는 걸 실습으로 확인했다.

### UI 라이브러리 / 배포

- Element Plus 같은 라이브러리도 CSS 커스텀 프로퍼티(`--el-color-primary` 등)를 오버라이드하면 라이브러리 기본 톤이 아니라 프로젝트 고유 디자인 시스템(Toss 스타일)에 맞출 수 있다는 걸 배웠다.
- `npm run build`로 생성되는 `dist/`가 정적 파일이기 때문에, Vercel 같은 정적 호스팅은 별도 서버 코드 없이 빌드 커맨드 + 환경변수만 설정하면 배포된다는 걸 확인했다.


## 느낀점

과제 수행 외에 즐겨찾기, 2열 그리드, 지도, 단위 토글처럼 스스로 기능을 고안해보면서 상태를 어느 스토어에 둘지, 컴포넌트 책임을 어디까지 나눌지와 같은 기준에 대해서 고민했다. 
예를 들어 삭제 버튼 클릭이 카드 전체 클릭 이벤트로 버블링돼 상세 페이지로 튕기는 버그를 @click.stop으로 잡으면서 Props/Emits 단방향 흐름과 이벤트 전파를 같이 이해하게 됐고, 기능이 늘어날수록 views/, store.js에 코드가 정리되지 않은 것이 보여 src/weather/와  feature-folder로 리팩토링했다.UI 라이브러리도 기본 컴포넌트 외에도 CSS 변수 오버라이드로 디자인 톤을 통일했다. 해당 실습을 통해 수업에서 배웠던 개념과 어떤 기능을 추가하고, 어떻게 로직을 설계하고 화면에 보이게 할 지에 대한 고민을 깊게 할 수 있었다.