<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useWeatherStore } from '@/weather/store'

const router = useRouter()
const weatherStore = useWeatherStore()

onMounted(() => {
  weatherStore.loadDefaults()
})

/* 등록된 도시 수는 메인 대시보드로, 최고/최저 기온은 해당 도시 상세 페이지로 이동 */
function goHome() {
  router.push('/')
}

function goToCity(city) {
  router.push('/weather/' + city.id)
}

const hottest = computed(() =>
  weatherStore.cities.length ? weatherStore.cities.reduce((a, b) => (a.temp > b.temp ? a : b)) : null,
)
const coldest = computed(() =>
  weatherStore.cities.length ? weatherStore.cities.reduce((a, b) => (a.temp < b.temp ? a : b)) : null,
)
const average = computed(() => {
  if (!weatherStore.cities.length) return null
  const sum = weatherStore.cities.reduce((total, city) => total + city.temp, 0)
  return Math.round((sum / weatherStore.cities.length) * 10) / 10
})
</script>

<template>
  <div class="weather-stats">
    <RouterLink to="/" class="weather-stats__back">← 뒤로</RouterLink>

    <p class="weather-stats__eyebrow">Dashboard</p>
    <h1 class="weather-stats__title">등록된 도시 통계</h1>

    <el-skeleton v-if="weatherStore.loading && !weatherStore.cities.length" :rows="3" animated />

    <template v-else-if="hottest">
      <div class="weather-stats__grid">
        <button type="button" class="weather-stats__tile hot" @click="goToCity(hottest)">
          <p class="weather-stats__tile-label">🔥 최고 기온</p>
          <p class="weather-stats__tile-value">{{ hottest.temp }}°</p>
          <p class="weather-stats__tile-sub">{{ hottest.name }} 보러가기 ›</p>
        </button>
        <button type="button" class="weather-stats__tile cold" @click="goToCity(coldest)">
          <p class="weather-stats__tile-label">🧊 최저 기온</p>
          <p class="weather-stats__tile-value">{{ coldest.temp }}°</p>
          <p class="weather-stats__tile-sub">{{ coldest.name }} 보러가기 ›</p>
        </button>
      </div>

      <div class="weather-stats__summary">
        <div class="weather-stats__summary-row">
          <span>📈 평균 기온</span>
          <strong>{{ average }}°C</strong>
        </div>
        <button
          type="button"
          class="weather-stats__summary-row weather-stats__summary-row--clickable"
          @click="goHome"
        >
          <span>📌 등록된 도시 수</span>
          <strong>{{ weatherStore.cities.length }}개 ›</strong>
        </button>
      </div>
    </template>

    <el-empty v-else description="등록된 도시가 없습니다." :image-size="72" />
  </div>
</template>

<style scoped>
.weather-stats {
  max-width: 420px;
  margin: 0 auto;
  padding: 32px 20px 60px;
}

.weather-stats__back {
  display: inline-block;
  margin-bottom: 12px;
  color: var(--toss-text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
}

.weather-stats__eyebrow {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--toss-blue);
}

.weather-stats__title {
  margin: 0 0 20px;
  font-size: 24px;
  font-weight: 800;
  color: var(--toss-text);
  letter-spacing: -0.5px;
}

.weather-stats__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 10px;
}

.weather-stats__tile {
  display: block;
  width: 100%;
  padding: 20px;
  border: none;
  border-radius: var(--toss-radius-lg);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.weather-stats__tile:hover {
  transform: translateY(-2px);
  box-shadow: var(--toss-shadow-md);
}

.weather-stats__tile-label {
  margin: 0 0 8px;
  font-size: 13px;
  color: var(--toss-text-secondary);
}

.weather-stats__tile-value {
  margin: 0;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.weather-stats__tile.hot .weather-stats__tile-value {
  color: var(--toss-red);
}

.weather-stats__tile.cold .weather-stats__tile-value {
  color: var(--toss-blue);
}

.weather-stats__tile-sub {
  margin: 4px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--toss-text-secondary);
}

.weather-stats__summary {
  padding: 4px 20px;
  border-radius: var(--toss-radius-lg);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.weather-stats__summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 16px 0;
  border: none;
  background: none;
  font-family: inherit;
  font-size: 14px;
  color: var(--toss-text-secondary);
}

.weather-stats__summary-row + .weather-stats__summary-row {
  border-top: 1px solid var(--toss-line);
}

.weather-stats__summary-row strong {
  color: var(--toss-text);
  font-size: 15px;
}

.weather-stats__summary-row--clickable {
  cursor: pointer;
  border-radius: var(--toss-radius-sm);
  transition: background-color 0.15s ease;
}

.weather-stats__summary-row--clickable:hover {
  background-color: var(--toss-bg);
}
</style>
