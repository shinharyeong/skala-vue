<script setup>
import { ref, computed } from 'vue'

/* 1) 배열 렌더링 (v-for) --------------------------------------------- */
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  // 5) 본인만의 데이터 추가
  { id: 'city_04', name: '제주', temp: 30, status: '맑음' },
])

/* 3) 양방향 바인딩 및 한글 처리 (:value, @input) - 검색 ------------------ */
const searchCity = ref('')

const filteredList = computed(() => {
  const keyword = searchCity.value.trim()
  if (!keyword) return weatherList.value
  return weatherList.value.filter((city) => city.name.includes(keyword))
})

/* 새 도시 추가 (온도 / 현재 상태 라벨 입력) ------------------------------ */
const newCityName = ref('')
const newCityTemp = ref('')
const newCityStatus = ref('')

function addCity() {
  const name = newCityName.value.trim()
  const status = newCityStatus.value.trim()

  if (!name) {
    alert('도시 이름을 입력해주세요.')
    return
  }
  if (newCityTemp.value === '' || Number.isNaN(Number(newCityTemp.value))) {
    alert('온도를 숫자로 입력해주세요.')
    return
  }
  if (!status) {
    alert('현재 상태를 입력해주세요.')
    return
  }

  weatherList.value.push({
    id: `city_${Date.now()}`,
    name,
    temp: Number(newCityTemp.value),
    status,
  })

  newCityName.value = ''
  newCityTemp.value = ''
  newCityStatus.value = ''
}

/* 4) 이벤트 - 카드 선택 상태 -------------------------------------------- */
const selectedCity = ref('')

function selectCard(cityName) {
  selectedCity.value = cityName
}

function showDetail(cityName, status, e) {
  e.stopPropagation()
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="weather-mockup">
    <h2>🌤️ 과제 1: 날씨 (Mockup)</h2>

    <!-- 3) 양방향 바인딩 및 한글 처리 - 검색 (실시간 필터링) -->
    <section class="search-box">
      <label>🔍 도시 검색</label>
      <input
        :value="searchCity"
        @input="searchCity = $event.target.value"
        placeholder="검색할 도시 이름 입력"
      />
      <p class="search-result">검색 중인 도시: {{ searchCity }}</p>
    </section>

    <!-- 새 도시 추가 (온도 / 현재 상태 라벨 입력) -->
    <section class="add-box">
      <h3>➕ 새 도시 추가</h3>

      <div class="field">
        <label>도시 이름</label>
        <input
          :value="newCityName"
          @input="newCityName = $event.target.value"
          placeholder="예: 인천"
        />
      </div>

      <div class="field">
        <label>온도 (°C)</label>
        <input
          type="number"
          :value="newCityTemp"
          @input="newCityTemp = $event.target.value"
          placeholder="예: 27"
        />
      </div>

      <div class="field">
        <label>현재 상태</label>
        <input
          :value="newCityStatus"
          @input="newCityStatus = $event.target.value"
          placeholder="예: 맑음, 비, 구름"
        />
      </div>

      <button class="add-btn" @click="addCity">추가</button>
    </section>

    <section class="weather-section">
      <h3>📍 지역별 날씨 현황</h3>

      <!-- 4) 이벤트 - 카드 클릭 시 상태바 표기 -->
      <p v-if="selectedCity" class="status-bar">{{ selectedCity }}이 선택되었습니다.</p>

      <p v-if="filteredList.length === 0" class="empty">일치하는 도시가 없습니다.</p>

      <!-- 1) v-for 배열 렌더링 -->
      <div
        v-for="city in filteredList"
        :key="city.id"
        class="weather-card"
        :class="{ selected: selectedCity === city.name }"
        @click="selectCard(city.name)"
      >
        <div class="card-header">
          <span class="city-name">{{ city.name }} ({{ city.status }})</span>

          <!-- 2) 조건부 렌더링 (v-if) -->
          <span v-if="city.temp >= 25" class="badge hot">☀ 더움 (25도 이상)</span>
          <span v-else class="badge cool">☁ 선선함 (25도 미만)</span>
        </div>

        <p class="temp">현재 기온: {{ city.temp }}°C</p>

        <!-- 4) 이벤트 & 수식어 - 버블링 없이 상세보기 -->
        <button class="detail-btn" @click="showDetail(city.name, city.status, $event)">
          상세보기
        </button>
      </div>
    </section>

    <p class="hint">카드를 클릭하거나 검색해 보세요.</p>
  </div>
</template>

<style scoped>
.weather-mockup {
  max-width: 420px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}

.search-box {
  margin-bottom: 20px;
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

.add-box {
  margin-bottom: 20px;
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background-color: #fafafa;
}

.add-box h3 {
  margin-top: 0;
}

.field {
  margin-bottom: 10px;
}

.field label {
  display: block;
  font-size: 13px;
  font-weight: bold;
  color: #555;
  margin-bottom: 4px;
}

.field input {
  width: 100%;
  box-sizing: border-box;
  padding: 7px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.add-btn {
  width: 100%;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  background-color: #42b883;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.add-btn:hover {
  background-color: #369870;
}

.status-bar {
  padding: 8px 12px;
  margin-bottom: 12px;
  background-color: #e6f4ea;
  color: #2e7d32;
  border-radius: 6px;
  font-weight: bold;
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
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.weather-card:hover {
  background-color: #f7f9fc;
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

.detail-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background-color: #e53935;
  color: white;
  cursor: pointer;
}

.detail-btn:hover {
  background-color: #c62828;
}

.hint {
  text-align: center;
  color: #888;
  font-size: 13px;
  margin-top: 16px;
}
</style>
