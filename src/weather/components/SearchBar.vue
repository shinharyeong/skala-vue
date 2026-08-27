<script setup>
import { Search } from '@element-plus/icons-vue'

defineProps({
  query: {
    type: String,
    default: '',
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update-query', 'search-submit'])

function onInput(value) {
  emit('update-query', value)
}

function onSubmit() {
  emit('search-submit')
}
</script>

<template>
  <div class="search-bar">
    <div class="search-bar__field">
      <el-icon class="search-bar__icon"><Search /></el-icon>
      <input
        class="search-bar__input"
        :value="query"
        placeholder="도시 이름 입력 (예: 인천, Tokyo)"
        @input="onInput($event.target.value)"
        @keyup.enter="onSubmit"
      />
    </div>
    <button class="search-bar__submit" :disabled="loading" @click="onSubmit">
      {{ loading ? '조회 중…' : '검색' }}
    </button>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  gap: 8px;
}

.search-bar__field {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  border-radius: var(--toss-radius-md);
  background-color: var(--toss-bg);
  transition: box-shadow 0.15s ease;
}

.search-bar__field:focus-within {
  box-shadow: 0 0 0 2px var(--toss-blue);
  background-color: var(--toss-card);
}

.search-bar__icon {
  color: var(--toss-text-tertiary);
  font-size: 16px;
}

.search-bar__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding: 13px 0;
  font-size: 14px;
  color: var(--toss-text);
}

.search-bar__input::placeholder {
  color: var(--toss-text-tertiary);
}

.search-bar__submit {
  padding: 0 20px;
  border: none;
  border-radius: var(--toss-radius-md);
  background-color: var(--toss-blue);
  color: white;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.search-bar__submit:hover:not(:disabled) {
  background-color: var(--toss-blue-strong);
}

.search-bar__submit:disabled {
  background-color: var(--toss-text-tertiary);
  cursor: default;
}
</style>
