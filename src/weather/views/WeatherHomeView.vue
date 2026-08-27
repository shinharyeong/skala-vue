<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useWeatherStore } from '@/weather/store'
import BaseDashboardCard from '@/weather/components/BaseDashboardCard.vue'
import SearchBar from '@/weather/components/SearchBar.vue'
import WeatherCard from '@/weather/components/WeatherCard.vue'
import UnitToggler from '@/weather/components/UnitToggler.vue'

const router = useRouter()
const weatherStore = useWeatherStore()

const searchCity = ref('')
const selectedCity = ref('')
const adding = ref(false)

onMounted(() => {
  weatherStore.loadDefaults()
})

const filteredList = computed(() => {
  const keyword = searchCity.value.trim()
  if (!keyword) return weatherStore.cities
  return weatherStore.cities.filter((city) => city.name.includes(keyword))
})

/* 즐겨찾기(고정)한 도시는 큰 카드로 한 줄씩, 나머지는 2열 그리드로 표시 */
const pinnedList = computed(() => filteredList.value.filter((city) => weatherStore.isFavorite(city.id)))
const gridList = computed(() => filteredList.value.filter((city) => !weatherStore.isFavorite(city.id)))

function handleUpdateQuery(query) {
  searchCity.value = query
}

function handleSelectCard(cityName) {
  selectedCity.value = cityName
}

/* alert() 대신 Programmatic Navigation으로 상세 페이지 이동 */
function handleClickDetail(city) {
  router.push('/weather/' + city.id)
}

function handleToggleFavorite(id) {
  const wasFavorite = weatherStore.isFavorite(id)
  weatherStore.toggleFavorite(id)
  ElMessage.success(wasFavorite ? '즐겨찾기에서 제거했어요.' : '즐겨찾기에 추가했어요.')
}

function handleRemove(id) {
  weatherStore.removeCity(id)
  ElMessage.info('목록에서 삭제했어요.')
}

/* 검색창에서 Enter/검색 버튼 -> Axios(OpenWeatherMap Geocoding + Current Weather API)로 실시간 조회해 목록에 추가/갱신 */
async function handleSearchSubmit() {
  const query = searchCity.value.trim()
  if (!query) return

  adding.value = true
  try {
    const city = await weatherStore.addCityByName(query)
    ElMessage.success(`${city.name} 날씨 정보를 불러왔습니다.`)
    selectedCity.value = city.name
    searchCity.value = '' // 조회된 도시 이름이 입력한 검색어와 다를 수 있어 필터를 초기화해 목록에서 바로 보이게 함
  } catch (e) {
    ElMessage.error(e.message ?? '날씨 정보를 불러오지 못했습니다.')
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <div class="weather-home">
    <p class="weather-home__eyebrow">Axios · OpenWeatherMap</p>
    <h1 class="weather-home__title">오늘 날씨, 실시간으로</h1>

    <div class="weather-home__toolbar">
      <nav class="weather-home__tabs">
        <RouterLink to="/" class="weather-home__tab">홈</RouterLink>
        <RouterLink to="/weather-stats" class="weather-home__tab">통계</RouterLink>
        <RouterLink to="/about" class="weather-home__tab">소개</RouterLink>
      </nav>
      <UnitToggler />
    </div>

    <el-alert
      v-if="weatherStore.error"
      :title="weatherStore.error"
      type="error"
      show-icon
      class="weather-home__alert"
    />

    <BaseDashboardCard title="도시 검색 · 추가">
      <SearchBar
        :query="searchCity"
        :loading="adding"
        @update-query="handleUpdateQuery"
        @search-submit="handleSearchSubmit"
      />
    </BaseDashboardCard>

    <p v-if="selectedCity" class="weather-home__status-bar">{{ selectedCity }} 선택됨</p>

    <el-skeleton v-if="weatherStore.loading && !weatherStore.cities.length" :rows="3" animated />

    <el-empty
      v-else-if="filteredList.length === 0"
      description="일치하는 도시가 없습니다."
      :image-size="72"
    />

    <template v-else>
      <WeatherCard
        v-for="city in pinnedList"
        :key="city.id"
        :city="city"
        size="large"
        :selected="selectedCity === city.name"
        :favorite="true"
        @select-card="handleSelectCard"
        @click-detail="handleClickDetail"
        @toggle-favorite="handleToggleFavorite"
        @remove-card="handleRemove"
      />

      <div v-if="gridList.length" class="weather-home__grid">
        <WeatherCard
          v-for="city in gridList"
          :key="city.id"
          :city="city"
          size="compact"
          :selected="selectedCity === city.name"
          :favorite="false"
          @select-card="handleSelectCard"
          @click-detail="handleClickDetail"
          @toggle-favorite="handleToggleFavorite"
          @remove-card="handleRemove"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.weather-home {
  max-width: 420px;
  margin: 0 auto;
  padding: 32px 20px 60px;
}

.weather-home__eyebrow {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--toss-blue);
  letter-spacing: 0.2px;
}

.weather-home__title {
  margin: 0 0 20px;
  font-size: 26px;
  font-weight: 800;
  color: var(--toss-text);
  letter-spacing: -0.5px;
}

.weather-home__toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
}

.weather-home__tabs {
  display: flex;
  flex: 1;
  gap: 4px;
  padding: 4px;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
  min-width: 0;
}

.weather-home__tab {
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

.weather-home__tab.router-link-exact-active {
  background-color: var(--toss-blue);
  color: white;
}

.weather-home__alert {
  margin-bottom: 16px;
  border-radius: var(--toss-radius-md);
}

.weather-home__status-bar {
  padding: 10px 16px;
  margin: -6px 0 12px;
  border-radius: var(--toss-radius-md);
  background-color: var(--toss-blue-soft);
  color: var(--toss-blue-strong);
  font-size: 13px;
  font-weight: 700;
}

.weather-home__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
</style>
