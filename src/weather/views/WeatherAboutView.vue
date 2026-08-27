<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/')
}

const features = [
  'Axios로 OpenWeatherMap API(Geocoding·현재 날씨·5일 예보)를 호출해 실시간 데이터를 보여줘요.',
  'Open-Meteo 대기질 API를 추가로 연동해 미세먼지 정보를 함께 제공해요.',
  'Element Plus 기반의 UI를 Toss 스타일로 리디자인했어요.',
  'URL로 상세 페이지에 바로 접근할 수 있는 동적 라우트를 제공해요.',
]
</script>

<template>
  <div class="weather-about">
    <nav class="weather-about__tabs">
      <RouterLink to="/" class="weather-about__tab">홈</RouterLink>
      <RouterLink to="/weather-stats" class="weather-about__tab">통계</RouterLink>
      <RouterLink to="/about" class="weather-about__tab">소개</RouterLink>
    </nav>

    <p class="weather-about__eyebrow">About</p>
    <h1 class="weather-about__title">이 앱에 대해</h1>
    <p class="weather-about__lead">
      Vue 3 · Vue Router · Pinia · Axios로 만든 실시간 날씨 대시보드
    </p>

    <section class="weather-about__card">
      <div v-for="feature in features" :key="feature" class="weather-about__feature">
        <span class="weather-about__dot" />
        <p>{{ feature }}</p>
      </div>
    </section>

    <button class="weather-about__home-btn" @click="goHome">메인 대시보드로 이동</button>
  </div>
</template>

<style scoped>
.weather-about {
  max-width: 420px;
  margin: 0 auto;
  padding: 32px 20px 60px;
}

.weather-about__tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  margin-bottom: 24px;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.weather-about__tab {
  flex: 1;
  text-align: center;
  padding: 9px 0;
  border-radius: var(--toss-radius-pill);
  text-decoration: none;
  color: var(--toss-text-secondary);
  font-size: 14px;
  font-weight: 600;
  transition: all 0.15s ease;
}

.weather-about__tab.router-link-exact-active {
  background-color: var(--toss-blue);
  color: white;
}

.weather-about__eyebrow {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--toss-blue);
}

.weather-about__title {
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 800;
  color: var(--toss-text);
  letter-spacing: -0.5px;
}

.weather-about__lead {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--toss-text-secondary);
  line-height: 1.6;
}

.weather-about__card {
  padding: 4px 20px;
  margin-bottom: 16px;
  border-radius: var(--toss-radius-lg);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.weather-about__feature {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 16px 0;
  font-size: 14px;
  color: var(--toss-text);
  line-height: 1.5;
}

.weather-about__feature + .weather-about__feature {
  border-top: 1px solid var(--toss-line);
}

.weather-about__dot {
  flex: 0 0 auto;
  width: 6px;
  height: 6px;
  margin-top: 7px;
  border-radius: 50%;
  background-color: var(--toss-blue);
}

.weather-about__home-btn {
  width: 100%;
  padding: 16px 0;
  border: none;
  border-radius: var(--toss-radius-md);
  background-color: var(--toss-blue);
  color: white;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.weather-about__home-btn:hover {
  background-color: var(--toss-blue-strong);
}
</style>
