<script setup>
import { computed } from 'vue'
import { iconUrl } from '@/weather/api/weather'
import { weatherGradient } from '@/weather/utils/weatherTheme'
import { useConfigStore } from '@/weather/stores/configStore'

const configStore = useConfigStore()

const props = defineProps({
  city: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
  favorite: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: 'large', // 'large' | 'compact'
  },
})

const emit = defineEmits(['select-card', 'click-detail', 'toggle-favorite', 'remove-card'])

const cardStyle = computed(() => ({ backgroundImage: weatherGradient(props.city.icon) }))

/* 종합실습: configStore의 단위 설정(섭씨/화씨)에 맞춰 기온 변환 */
const displayTemp = computed(() => configStore.convertTemp(props.city.temp))

function onSelect() {
  emit('select-card', props.city.name)
}

function onDetail(e) {
  e?.stopPropagation()
  emit('click-detail', props.city)
}

/* compact(2열 그리드) 카드는 별도 상세보기 버튼이 없어 카드 클릭 시 바로 상세 이동 */
function onCardClick() {
  if (props.size === 'compact') {
    onDetail()
  } else {
    onSelect()
  }
}

function onToggleFavorite(e) {
  e.stopPropagation()
  emit('toggle-favorite', props.city.id)
}

/* el-popconfirm의 @confirm 콜백은 DOM 이벤트를 넘기지 않음 (참조 버튼 클릭은 @click.stop으로 이미 막음) */
function onRemove() {
  emit('remove-card', props.city.id)
}
</script>

<template>
  <div
    class="weather-card"
    :class="[`weather-card--${size}`, { selected }]"
    :style="cardStyle"
    @click="onCardClick"
  >
    <div class="weather-card__actions">
      <button
        class="weather-card__icon-btn"
        :class="{ active: favorite }"
        title="즐겨찾기"
        @click="onToggleFavorite"
      >
        {{ favorite ? '★' : '☆' }}
      </button>
      <el-popconfirm
        title="이 도시를 삭제할까요?"
        confirm-button-text="삭제"
        cancel-button-text="취소"
        confirm-button-type="danger"
        width="180"
        @confirm="onRemove"
      >
        <template #reference>
          <button class="weather-card__icon-btn" title="삭제" @click.stop>✕</button>
        </template>
      </el-popconfirm>
    </div>

    <div class="weather-card__top">
      <div class="weather-card__place">
        <span class="weather-card__name">{{ city.name }}</span>
        <span class="weather-card__status">{{ city.status }}</span>
      </div>
      <img v-if="city.icon" class="weather-card__icon" :src="iconUrl(city.icon)" :alt="city.status" />
    </div>

    <div class="weather-card__bottom">
      <span class="weather-card__temp"
        >{{ displayTemp }}<span class="weather-card__deg">{{ configStore.unitSymbol }}</span></span
      >
      <span class="weather-card__pill" :class="city.temp >= 25 ? 'hot' : 'cool'">
        {{ city.temp >= 25 ? '더움' : '선선함' }}
      </span>
      <button v-if="size === 'large'" class="weather-card__detail-btn" @click="onDetail">
        상세보기
      </button>
    </div>
  </div>
</template>

<style scoped>
.weather-card {
  position: relative;
  padding: 20px;
  border-radius: var(--toss-radius-lg);
  background-color: var(--toss-card);
  background-repeat: no-repeat;
  box-shadow: var(--toss-shadow-sm);
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.weather-card--large {
  margin-bottom: 12px;
}

.weather-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--toss-shadow-md);
}

.weather-card.selected {
  box-shadow:
    0 0 0 2px var(--toss-blue) inset,
    var(--toss-shadow-sm);
}

.weather-card__actions {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  display: flex;
  gap: 4px;
}

.weather-card__icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: none;
  border-radius: 50%;
  background-color: #ffffff;
  color: var(--toss-text-secondary);
  font-size: 13px;
  line-height: 1;
  box-shadow: var(--toss-shadow-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.weather-card__icon-btn:hover {
  background-color: white;
  color: var(--toss-text);
}

.weather-card__icon-btn.active {
  color: #f5a623;
}

.weather-card__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.weather-card__place {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.weather-card__name {
  font-weight: 700;
  color: var(--toss-text);
}

.weather-card__status {
  color: var(--toss-text-secondary);
}

.weather-card__bottom {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.weather-card__temp {
  font-weight: 800;
  color: var(--toss-text);
  letter-spacing: -0.5px;
}

.weather-card__deg {
  font-weight: 600;
  color: var(--toss-text-secondary);
}

.weather-card__pill {
  padding: 4px 10px;
  border-radius: var(--toss-radius-pill);
  font-size: 12px;
  font-weight: 700;
}

.weather-card__pill.hot {
  background-color: var(--toss-red-soft);
  color: var(--toss-red);
}

.weather-card__pill.cool {
  background-color: var(--toss-blue-soft);
  color: var(--toss-blue-strong);
}

.weather-card__detail-btn {
  margin-left: auto;
  padding: 8px 14px;
  border: none;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-bg);
  color: var(--toss-text-secondary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.weather-card__detail-btn:hover {
  background-color: var(--toss-blue);
  color: white;
}

/* large: 즐겨찾기(고정) 카드 — 큼직하게 */
.weather-card--large .weather-card__icon {
  width: 44px;
  height: 44px;
  margin-top: 14px;
}

.weather-card--large .weather-card__name {
  font-size: 16px;
}

.weather-card--large .weather-card__status {
  font-size: 13px;
}

.weather-card--large .weather-card__temp {
  font-size: 32px;
}

.weather-card--large .weather-card__deg {
  font-size: 20px;
}

/* compact: 2열 그리드용 — 작게 */
.weather-card--compact {
  padding: 14px;
}

.weather-card--compact .weather-card__icon {
  width: 32px;
  height: 32px;
  margin-top: 12px;
}

.weather-card--compact .weather-card__name {
  font-size: 14px;
}

.weather-card--compact .weather-card__status {
  font-size: 11px;
}

.weather-card--compact .weather-card__temp {
  font-size: 22px;
}

.weather-card--compact .weather-card__deg {
  font-size: 14px;
}

.weather-card--compact .weather-card__pill {
  font-size: 11px;
  padding: 3px 8px;
}

.weather-card--compact .weather-card__bottom {
  margin-top: 8px;
}
</style>
