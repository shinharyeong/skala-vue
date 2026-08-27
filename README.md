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

## 과제별 구현 위치

| Hands-on | 경로 | 설명 |
| --- | --- | --- |
| Weather Mockup | `src/components/practices/basic/WeatherMockup.vue` | v-for/v-if, 양방향 바인딩 검색, 이벤트 수식어 |
| Weather Composition | `src/components/practices/composition/WeatherComposition.vue` | computed/watch/watchEffect |
| Weather Component | `src/components/practices/component/` | Props/Emits, Slot 기반 컴포넌트 분리 |
| Weather Router · Store · Axios · UI Library | `src/weather/` | Vue Router(동적 라우트), Pinia(도시 목록·즐겨찾기·단위 설정), Axios(OpenWeatherMap·Open-Meteo), Element Plus |

`src/weather/`는 실제 OpenWeatherMap API로 도시를 검색해 실시간 날씨·5일 예보·대기질(Open-Meteo)·지도(Leaflet)를 보여주는 완성형 대시보드이며, 홈 화면 상단에서 섭씨/화씨 단위를 전환할 수 있습니다.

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
