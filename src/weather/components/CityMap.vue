<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { OWM_API_KEY } from '@/weather/api/http'

/* Vite 번들 환경에서 Leaflet 기본 마커 아이콘 경로가 깨지는 문제 보정 */
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

const props = defineProps({
  lat: { type: Number, required: true },
  lon: { type: Number, required: true },
  name: { type: String, default: '' },
})

/* OpenWeatherMap Weather Maps 1.0 (무료 API Key로 사용 가능한 타일 레이어) */
const LAYERS = [
  { key: 'precipitation_new', label: '강수' },
  { key: 'clouds_new', label: '구름' },
  { key: 'temp_new', label: '기온' },
  { key: '', label: '끄기' },
]

const mapEl = ref(null)
const activeLayer = ref(LAYERS[0].key)
let map = null
let weatherTileLayer = null

function renderWeatherLayer() {
  if (weatherTileLayer) {
    map.removeLayer(weatherTileLayer)
    weatherTileLayer = null
  }
  if (!activeLayer.value) return

  weatherTileLayer = L.tileLayer(
    `https://tile.openweathermap.org/map/${activeLayer.value}/{z}/{x}/{y}.png?appid=${OWM_API_KEY}`,
    { opacity: 0.55, maxZoom: 18 },
  ).addTo(map)
}

function setLayer(key) {
  activeLayer.value = key
  renderWeatherLayer()
}

onMounted(() => {
  map = L.map(mapEl.value, { scrollWheelZoom: false }).setView([props.lat, props.lon], 10)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19,
  }).addTo(map)

  L.marker([props.lat, props.lon]).addTo(map).bindPopup(props.name).openPopup()

  renderWeatherLayer()
})

onBeforeUnmount(() => {
  map?.remove()
})
</script>

<template>
  <div>
    <div ref="mapEl" class="city-map" />
    <div class="city-map__layers">
      <button
        v-for="layer in LAYERS"
        :key="layer.key || 'off'"
        type="button"
        class="city-map__layer-btn"
        :class="{ active: activeLayer === layer.key }"
        @click="setLayer(layer.key)"
      >
        {{ layer.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.city-map {
  width: 100%;
  height: 220px;
  border-radius: var(--toss-radius-md);
  overflow: hidden;
}

.city-map__layers {
  display: flex;
  gap: 6px;
  margin-top: 10px;
}

.city-map__layer-btn {
  padding: 6px 12px;
  border: none;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-bg);
  color: var(--toss-text-secondary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.city-map__layer-btn.active {
  background-color: var(--toss-blue);
  color: white;
}
</style>
