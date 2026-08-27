<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWeatherStore } from '@/weather/store'
import { getForecast, iconUrl } from '@/weather/api/weather'
import { getAirQuality } from '@/weather/api/airQuality'
import { weatherGradient } from '@/weather/utils/weatherTheme'
import { useConfigStore } from '@/weather/stores/configStore'
import BaseDashboardCard from '@/weather/components/BaseDashboardCard.vue'
import CityMap from '@/weather/components/CityMap.vue'

const configStore = useConfigStore()

const route = useRoute()
const weatherStore = useWeatherStore()

const city = ref(null)
const forecast = ref([])
const airQuality = ref(null)
const loading = ref(true)
const errorMessage = ref('')

/* 스토어(목록)에 있으면 재사용, 없으면(새로고침 등) id에 담긴 좌표로 재조회 */
async function loadDetail(cityId) {
  loading.value = true
  errorMessage.value = ''
  forecast.value = []
  airQuality.value = null

  try {
    city.value = await weatherStore.ensureCity(cityId)
    if (!city.value) {
      errorMessage.value = '해당 도시 정보를 찾을 수 없습니다.'
      return
    }

    /* 요구사항: OpenWeatherMap 추가 API(5일 예보) + 기타 외부 API(대기질) 병렬 호출 */
    const [forecastResult, airQualityResult] = await Promise.allSettled([
      getForecast(city.value.lat, city.value.lon),
      getAirQuality(city.value.lat, city.value.lon),
    ])

    if (forecastResult.status === 'fulfilled') forecast.value = forecastResult.value
    if (airQualityResult.status === 'fulfilled') airQuality.value = airQualityResult.value
  } catch (e) {
    errorMessage.value = e.message ?? '날씨 정보를 불러오지 못했습니다.'
  } finally {
    loading.value = false
  }
}

onMounted(() => loadDetail(route.params.cityId))
watch(() => route.params.cityId, (id) => loadDetail(id))

const heroStyle = computed(() => ({ backgroundImage: weatherGradient(city.value?.icon) }))

/* European AQI 등급별 게이지 색상 (@/weather/api/airQuality.js의 등급 기준과 동일) */
function aqiColor(aqi) {
  if (aqi == null) return '#8b95a1'
  if (aqi <= 20) return '#12b886'
  if (aqi <= 40) return '#3182f6'
  if (aqi <= 60) return '#f5a623'
  if (aqi <= 80) return '#f04452'
  return '#9c1c1c'
}
</script>

<template>
  <div class="weather-detail">
    <RouterLink to="/" class="weather-detail__back">← 뒤로</RouterLink>

    <el-skeleton v-if="loading" :rows="5" animated style="margin-top: 16px" />

    <el-alert
      v-else-if="errorMessage"
      :title="errorMessage"
      type="error"
      show-icon
      style="margin-top: 16px"
    />

    <template v-else-if="city">
      <section class="weather-detail__hero" :style="heroStyle">
        <img v-if="city.icon" class="weather-detail__hero-icon" :src="iconUrl(city.icon)" :alt="city.status" />
        <p class="weather-detail__hero-name">{{ city.name }}</p>
        <p class="weather-detail__hero-temp"
          >{{ configStore.convertTemp(city.temp) }}<span>{{ configStore.unitSymbol }}</span></p
        >
        <p class="weather-detail__hero-status">
          {{ city.status }} · 체감 {{ configStore.convertTemp(city.feelsLike) }}{{ configStore.unitSymbol }}
        </p>
      </section>

      <div class="weather-detail__stats">
        <div class="weather-detail__stat weather-detail__stat--gauge">
          <p class="weather-detail__stat-label">💧 습도</p>
          <el-progress type="circle" :percentage="city.humidity" :width="56" :stroke-width="6" color="#3182f6">
            <template #default="{ percentage }">
              <span class="weather-detail__gauge-text">{{ percentage }}%</span>
            </template>
          </el-progress>
        </div>
        <div class="weather-detail__stat">
          <p class="weather-detail__stat-label">🌬️ 풍속</p>
          <p class="weather-detail__stat-value">{{ city.windSpeed }}m/s</p>
        </div>
        <div class="weather-detail__stat">
          <p class="weather-detail__stat-label">🌡️ 기압</p>
          <p class="weather-detail__stat-value">{{ city.pressure }}hPa</p>
        </div>
        <div class="weather-detail__stat weather-detail__stat--gauge">
          <p class="weather-detail__stat-label">🌫️ 대기질</p>
          <el-progress
            v-if="airQuality"
            type="circle"
            :percentage="Math.min(airQuality.europeanAqi, 100)"
            :width="56"
            :stroke-width="6"
            :color="aqiColor(airQuality.europeanAqi)"
          >
            <template #default>
              <span class="weather-detail__gauge-text">{{ airQuality.level }}</span>
            </template>
          </el-progress>
          <p v-else class="weather-detail__stat-value">-</p>
        </div>
      </div>

      <BaseDashboardCard title="3시간 간격 예보">
        <div v-if="forecast.length" class="weather-detail__forecast">
          <div v-for="entry in forecast" :key="entry.dt.getTime()" class="weather-detail__forecast-item">
            <span class="weather-detail__forecast-time">
              {{ entry.dt.toLocaleString('ko-KR', { weekday: 'short', hour: '2-digit' }) }}
            </span>
            <img :src="iconUrl(entry.icon)" :alt="entry.status" class="weather-detail__forecast-icon" />
            <span class="weather-detail__forecast-temp"
              >{{ configStore.convertTemp(entry.temp) }}{{ configStore.unitSymbol }}</span
            >
          </div>
        </div>
        <el-empty v-else description="예보 정보를 불러오지 못했습니다." :image-size="48" />
      </BaseDashboardCard>

      <BaseDashboardCard v-if="airQuality" title="대기질 상세 (Open-Meteo)">
        <div class="weather-detail__aqi">
          <span class="weather-detail__aqi-pill">{{ airQuality.level }}</span>
          <span class="weather-detail__aqi-item">PM2.5 {{ airQuality.pm2_5 }}µg/m³</span>
          <span class="weather-detail__aqi-item">PM10 {{ airQuality.pm10 }}µg/m³</span>
        </div>
      </BaseDashboardCard>

      <BaseDashboardCard title="지도 (OpenWeatherMap Weather Maps)">
        <CityMap :lat="city.lat" :lon="city.lon" :name="city.name" />
      </BaseDashboardCard>
    </template>
  </div>
</template>

<style scoped>
.weather-detail {
  max-width: 420px;
  margin: 0 auto;
  padding: 32px 20px 60px;
}

.weather-detail__back {
  display: inline-block;
  margin-bottom: 12px;
  color: var(--toss-text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
}

.weather-detail__hero {
  text-align: center;
  padding: 32px 20px;
  margin-bottom: 12px;
  border-radius: var(--toss-radius-lg);
  background-color: var(--toss-card);
  background-repeat: no-repeat;
  box-shadow: var(--toss-shadow-sm);
  transition: background-image 0.3s ease;
}

.weather-detail__hero-icon {
  width: 80px;
  height: 80px;
}

.weather-detail__hero-name {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--toss-text);
}

.weather-detail__hero-temp {
  margin: 4px 0 0;
  font-size: 56px;
  font-weight: 800;
  color: var(--toss-text);
  letter-spacing: -1px;
}

.weather-detail__hero-temp span {
  font-size: 32px;
  color: var(--toss-text-secondary);
}

.weather-detail__hero-status {
  margin: 0;
  font-size: 14px;
  color: var(--toss-text-secondary);
}

.weather-detail__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 16px;
}

.weather-detail__stat {
  padding: 16px;
  border-radius: var(--toss-radius-md);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.weather-detail__stat--gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.weather-detail__stat--gauge .weather-detail__stat-label {
  margin: 0;
}

.weather-detail__gauge-text {
  font-size: 12px;
  font-weight: 700;
  color: var(--toss-text);
}

.weather-detail__stat-label {
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--toss-text-secondary);
}

.weather-detail__stat-value {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--toss-text);
}

.weather-detail__forecast {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  margin: 0 -4px;
}

.weather-detail__forecast-item {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 10px;
  border-radius: var(--toss-radius-sm);
  background-color: var(--toss-bg);
  min-width: 64px;
}

.weather-detail__forecast-time {
  font-size: 12px;
  color: var(--toss-text-secondary);
}

.weather-detail__forecast-icon {
  width: 32px;
  height: 32px;
}

.weather-detail__forecast-temp {
  font-size: 14px;
  font-weight: 700;
  color: var(--toss-text);
}

.weather-detail__aqi {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.weather-detail__aqi-pill {
  padding: 6px 12px;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-blue-soft);
  color: var(--toss-blue-strong);
  font-size: 13px;
  font-weight: 700;
}

.weather-detail__aqi-item {
  font-size: 13px;
  color: var(--toss-text-secondary);
}
</style>
