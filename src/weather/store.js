import { ref } from 'vue'
import { defineStore } from 'pinia'
import { geocodeCity, getCurrentWeather } from '@/weather/api/weather'

/* 기본으로 보여줄 지점 (칠판 예시: 위도 37.4058453 / 경도 127.0998294 = 판교) */
const DEFAULT_LOCATIONS = [
  { name: '판교(SKALA)', lat: 37.4058453, lon: 127.0998294 },
  { name: '서울', lat: 37.5665, lon: 126.978 },
  { name: '부산', lat: 35.1796, lon: 129.0756 },
  { name: '제주', lat: 33.4996, lon: 126.5312 },
]

const FAVORITES_KEY = 'weather-favorites'

function toId(lat, lon) {
  return `${lat.toFixed(4)}_${lon.toFixed(4)}`
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useWeatherStore = defineStore('weather', () => {
  const cities = ref([])
  const loading = ref(false)
  const error = ref('')
  const favorites = ref(loadFavorites())

  function upsert(entry) {
    const idx = cities.value.findIndex((c) => c.id === entry.id)
    if (idx === -1) {
      cities.value.push(entry)
    } else {
      cities.value[idx] = entry
    }
    return entry
  }

  async function fetchByCoords(name, lat, lon) {
    const weather = await getCurrentWeather(lat, lon)
    return upsert({ id: toId(lat, lon), lat, lon, name: name ?? weather.name, ...weather })
  }

  /* 도시 이름으로 검색 -> Geocoding API로 좌표 변환 -> 현재 날씨 조회 (요구사항: Axios로 실 날씨 데이터 조회) */
  async function addCityByName(query) {
    loading.value = true
    error.value = ''
    try {
      const place = await geocodeCity(query)
      return await fetchByCoords(place.name, place.lat, place.lon)
    } catch (e) {
      error.value = e.message ?? '날씨 정보를 불러오지 못했습니다.'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function loadDefaults() {
    if (cities.value.length) return
    loading.value = true
    error.value = ''
    try {
      await Promise.all(DEFAULT_LOCATIONS.map((loc) => fetchByCoords(loc.name, loc.lat, loc.lon)))
    } catch (e) {
      error.value = e.message ?? '날씨 정보를 불러오지 못했습니다.'
    } finally {
      loading.value = false
    }
  }

  function findById(id) {
    return cities.value.find((c) => c.id === id) ?? null
  }

  /* 상세 페이지 새로고침 등으로 목록이 비어있을 때 좌표를 id에서 복원해 재조회 */
  async function ensureCity(id) {
    const found = findById(id)
    if (found) return found

    const [latStr, lonStr] = id.split('_')
    const lat = Number(latStr)
    const lon = Number(lonStr)
    if (Number.isNaN(lat) || Number.isNaN(lon)) return null

    loading.value = true
    error.value = ''
    try {
      return await fetchByCoords(null, lat, lon)
    } catch (e) {
      error.value = e.message ?? '날씨 정보를 불러오지 못했습니다.'
      return null
    } finally {
      loading.value = false
    }
  }

  function removeCity(id) {
    cities.value = cities.value.filter((c) => c.id !== id)
    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter((f) => f !== id)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.value))
    }
  }

  function isFavorite(id) {
    return favorites.value.includes(id)
  }

  /* 즐겨찾기 목록은 localStorage에 저장해 새로고침 후에도 유지 */
  function toggleFavorite(id) {
    favorites.value = isFavorite(id)
      ? favorites.value.filter((f) => f !== id)
      : [...favorites.value, id]
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.value))
  }

  return {
    cities,
    loading,
    error,
    favorites,
    addCityByName,
    loadDefaults,
    findById,
    ensureCity,
    removeCity,
    isFavorite,
    toggleFavorite,
  }
})
