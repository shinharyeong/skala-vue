<script setup>
import { ref, computed } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

/* 모든 반응형 데이터는 WeatherParent가 유지한다 */
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '제주', temp: 30, status: '맑음' },
])

const searchCity = ref('')
const selectedCity = ref('')

const filteredList = computed(() => {
  const keyword = searchCity.value.trim()
  if (!keyword) return weatherList.value
  return weatherList.value.filter((city) => city.name.includes(keyword))
})

/* SearchBar → update-query 이벤트 수신 */
function handleUpdateQuery(query) {
  searchCity.value = query
}

/* WeatherCard → select-card 이벤트 수신 */
function handleSelectCard(cityName) {
  selectedCity.value = cityName
}

/* WeatherCard → click-detail 이벤트 수신 */
function handleClickDetail({ name, status }) {
  window.alert(`${name}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="weather-parent">
    <h2>🌤️ 과제 3: 날씨 (컴포넌트)</h2>

    <!-- BaseDashboardCard의 slot으로 SearchBar를 주입 -->
    <BaseDashboardCard title="🔍 도시 검색 (한글 즉시 동기화)">
      <SearchBar :query="searchCity" @update-query="handleUpdateQuery" />
    </BaseDashboardCard>

    <!-- BaseDashboardCard의 slot으로 WeatherCard 목록을 주입 -->
    <BaseDashboardCard title="📍 지역별 날씨 현황">
      <p v-if="selectedCity" class="weather-parent__status-bar">
        {{ selectedCity }}이 선택되었습니다.
      </p>
      <p v-if="filteredList.length === 0" class="weather-parent__empty">
        일치하는 도시가 없습니다.
      </p>

      <WeatherCard
        v-for="city in filteredList"
        :key="city.id"
        :city="city"
        :selected="selectedCity === city.name"
        @select-card="handleSelectCard"
        @click-detail="handleClickDetail"
      />
    </BaseDashboardCard>

    <p class="weather-parent__hint">카드를 클릭하거나 검색해 보세요.</p>
  </div>
</template>

<style scoped>
.weather-parent {
  max-width: 420px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}

.weather-parent__status-bar {
  padding: 8px 12px;
  margin-bottom: 12px;
  background-color: #e6f4ea;
  color: #2e7d32;
  border-radius: 6px;
  font-weight: bold;
}

.weather-parent__empty {
  color: #999;
  text-align: center;
  padding: 10px 0;
}

.weather-parent__hint {
  text-align: center;
  color: #888;
  font-size: 13px;
  margin-top: 16px;
}
</style>
