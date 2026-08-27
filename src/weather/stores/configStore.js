import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

/* 종합실습: 온도 단위(섭씨/화씨) 전역 설정 스토어 */
export const useConfigStore = defineStore('config', () => {
  const unit = ref('celsius') // 'celsius' | 'fahrenheit'

  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))

  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  /* 섭씨 원본 온도를 현재 설정 단위에 맞는 값으로 변환 */
  function convertTemp(celsiusTemp) {
    if (celsiusTemp == null) return celsiusTemp
    if (unit.value === 'fahrenheit') {
      return Math.round((celsiusTemp * 9) / 5 + 32)
    }
    return celsiusTemp
  }

  return { unit, unitSymbol, toggleUnit, convertTemp }
})
