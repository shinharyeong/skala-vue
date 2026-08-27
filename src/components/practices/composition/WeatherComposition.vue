<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

/* ============================================================
  1) 반응형 상태 관리 (1일차 WeatherMockup과 동일한 데이터 구조)
============================================================= */
const searchQuery = ref('')
const selectedCityInfo = ref(null)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '제주', temp: 30, status: '맑음' },
])

/* ============================================================
  5) 본인만의 반응형 상태 변수 - 온도 단위(섭씨/화씨) 토글
============================================================= */
const tempUnit = ref('C')

/* ============================================================
  모니터링 로그 패널 (watch / watchEffect 동작을 화면에서도 확인)
============================================================= */
const monitorLogs = ref([])

function addLog(message) {
  console.log(message)
  monitorLogs.value.unshift(message)
  if (monitorLogs.value.length > 8) {
    monitorLogs.value.pop()
  }
}

/* ============================================================
  2) 검색 도시 (computed 활용) - filteredWeatherList
============================================================= */
const filteredWeatherList = computed(() => {
  const keyword = searchQuery.value.trim()
  if (!keyword) return weatherList.value
  return weatherList.value.filter((city) => city.name.includes(keyword))
})

/* 5) 본인만의 Computed - 온도 단위에 맞춰 변환된 결과 리스트 */
const displayWeatherList = computed(() => {
  return filteredWeatherList.value.map((city) => ({
    ...city,
    displayTemp: tempUnit.value === 'C' ? city.temp : Math.round((city.temp * 9) / 5 + 32),
  }))
})

const statusMessage = computed(() => {
  return selectedCityInfo.value ? `${selectedCityInfo.value.name}이 선택되었습니다.` : '선택된 도시가 없습니다.'
})

/* ============================================================
  3) 반응형 변수 변화 감시 (watch, watchEffect)
============================================================= */

// selectedCityInfo 감시 (watch 이용): 상태바 문구가 바뀔 때마다 콘솔로그 작성
watch(selectedCityInfo, () => {
  addLog(`⭐ [watch 감지] 상태 바 문구가 업데이트되었습니다 → "${statusMessage.value}"`)
})

// searchQuery 감시 (watchEffect 이용): 타이핑할 때마다 변하는 검색어를 추적하여 콘솔로그 작성
watchEffect(() => {
  addLog(`📡 [watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 해당하는 API 데이터를 불러옵니다...`)
})

// 5) 본인만의 Watcher - 온도 단위가 바뀔 때 알림
watch(tempUnit, (newUnit) => {
  addLog(`🌡️ [watch 감지] 온도 단위가 ${newUnit === 'C' ? '섭씨(°C)' : '화씨(°F)'}로 변경되었습니다.`)
})

function selectCity(city) {
  selectedCityInfo.value = city
}

function clearSelection() {
  selectedCityInfo.value = null
}
</script>

<template>
  <div class="weather-mockup">
    <h2>🌤️ 과제 2: 날씨 (컴포지션)</h2>

    <!-- 검색 -->
    <section class="search-box">
      <label>🔍 도시 검색</label>
      <input
        :value="searchQuery"
        @input="searchQuery = $event.target.value"
        placeholder="검색할 도시 이름 입력"
      />
      <p class="search-result">검색 중인 도시: {{ searchQuery }}</p>
    </section>

    <!-- 본인만의 상태: 온도 단위 토글 -->
    <section class="unit-box">
      <span>🌡️ 온도 단위: </span>
      <button :class="{ active: tempUnit === 'C' }" @click="tempUnit = 'C'">섭씨(°C)</button>
      <button :class="{ active: tempUnit === 'F' }" @click="tempUnit = 'F'">화씨(°F)</button>
    </section>

    <section class="weather-section">
      <h3>📍 지역별 날씨 현황</h3>

      <!-- 4) 검색 결과 표시 -->
      <p class="status-bar">
        {{ statusMessage }}
        <button v-if="selectedCityInfo" class="clear-btn" @click="clearSelection">선택 해제</button>
      </p>

      <p v-if="displayWeatherList.length === 0" class="empty">
        검색 결과와 일치하는 도시가 없습니다.
      </p>

      <div
        v-for="city in displayWeatherList"
        :key="city.id"
        class="weather-card"
        :class="{ selected: selectedCityInfo && selectedCityInfo.id === city.id }"
      >
        <div class="card-header">
          <span class="city-name">{{ city.name }} ({{ city.status }})</span>
          <span v-if="city.temp >= 25" class="badge hot">☀ 더움</span>
          <span v-else class="badge cool">☁ 선선함</span>
        </div>

        <p class="temp">현재 기온: {{ city.displayTemp }}°{{ tempUnit }}</p>

        <button class="select-btn" @click="selectCity(city)">선택하기</button>
      </div>
    </section>

    <!-- watch / watchEffect 모니터링 로그 패널 -->
    <section class="monitor-panel">
      <h3>👀 반응형 감시 로그</h3>
      <ul>
        <li v-for="(log, index) in monitorLogs" :key="index">{{ log }}</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.weather-mockup {
  max-width: 460px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}

.search-box {
  margin-bottom: 16px;
}

.search-box label {
  display: block;
  font-weight: bold;
  margin-bottom: 6px;
}

.search-box input {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.search-result {
  margin-top: 6px;
  color: #555;
  font-size: 14px;
}

.unit-box {
  margin-bottom: 16px;
}

.unit-box button {
  margin-left: 6px;
  padding: 4px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background: white;
  cursor: pointer;
}

.unit-box button.active {
  background-color: #42b883;
  color: white;
  border-color: #42b883;
}

.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  margin-bottom: 12px;
  background-color: #e6f4ea;
  color: #2e7d32;
  border-radius: 6px;
  font-weight: bold;
}

.clear-btn {
  padding: 4px 8px;
  border: none;
  border-radius: 6px;
  background-color: #cfd8dc;
  cursor: pointer;
  font-weight: normal;
  font-size: 12px;
}

.empty {
  color: #999;
  text-align: center;
  padding: 10px 0;
}

.weather-card {
  padding: 14px;
  margin-bottom: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
  transition: background-color 0.2s ease;
}

.weather-card.selected {
  background-color: #e3f2fd;
  border-color: #64b5f6;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.city-name {
  font-weight: bold;
}

.badge {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
}

.badge.hot {
  background-color: #ffecec;
  color: #e53935;
}

.badge.cool {
  background-color: #e8f0fe;
  color: #1e88e5;
}

.temp {
  margin: 4px 0 10px;
  color: #333;
}

.select-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background-color: #42b883;
  color: white;
  cursor: pointer;
}

.select-btn:hover {
  background-color: #369870;
}

.monitor-panel {
  margin-top: 20px;
  padding: 12px 14px;
  background-color: #f0faff;
  border-radius: 8px;
}

.monitor-panel ul {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  font-size: 12px;
  color: #333;
}

.monitor-panel li {
  padding: 4px 0;
  border-bottom: 1px dashed #d5e8f5;
}

.monitor-panel li:last-child {
  border-bottom: none;
}
</style>
