<script setup>
import { useConfigStore } from '@/weather/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span class="unit-toggler__label">
      날씨단위: {{ configStore.unit === 'celsius' ? '섭씨' : '화씨' }}({{ configStore.unitSymbol }})
    </span>
    <button class="unit-toggler__btn" @click="configStore.toggleUnit">단위변경</button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 14px;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.unit-toggler__label {
  font-size: 12px;
  font-weight: 600;
  color: var(--toss-text-secondary);
  white-space: nowrap;
}

.unit-toggler__btn {
  padding: 6px 12px;
  border: none;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-blue);
  color: white;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}

.unit-toggler__btn:hover {
  background-color: var(--toss-blue-strong);
}
</style>
