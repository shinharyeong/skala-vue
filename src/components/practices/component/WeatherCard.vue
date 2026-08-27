<script setup>
const props = defineProps({
  city: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select-card', 'click-detail'])

function onSelect() {
  emit('select-card', props.city.name)
}

function onDetail(e) {
  e.stopPropagation()
  emit('click-detail', { name: props.city.name, status: props.city.status })
}
</script>

<template>
  <div class="weather-card" :class="{ selected }" @click="onSelect">
    <div class="weather-card__header">
      <span class="weather-card__name">{{ city.name }} ({{ city.status }})</span>

      <span v-if="city.temp >= 25" class="badge hot">☀ 더움 (25도 이상)</span>
      <span v-else class="badge cool">☁ 선선함 (25도 미만)</span>
    </div>

    <p class="weather-card__temp">현재 기온: {{ city.temp }}°C</p>

    <button class="weather-card__detail-btn" @click="onDetail">상세보기</button>
  </div>
</template>

<style scoped>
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

.weather-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.weather-card__name {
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

.weather-card__temp {
  margin: 4px 0 10px;
  color: #333;
}

.weather-card__detail-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background-color: #e53935;
  color: white;
  cursor: pointer;
}

.weather-card__detail-btn:hover {
  background-color: #c62828;
}
</style>
