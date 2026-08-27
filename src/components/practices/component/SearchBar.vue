<script setup>
defineProps({
  query: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update-query'])

function onInput(e) {
  emit('update-query', e.target.value)
}
</script>

<template>
  <div class="search-bar">
    <input :value="query" @input="onInput" placeholder="검색할 도시 이름 입력" />
    <p class="search-bar__result">검색 중인 도시: {{ query }}</p>
  </div>
</template>

<style scoped>
.search-bar input {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.search-bar__result {
  margin-top: 6px;
  margin-bottom: 0;
  color: #555;
  font-size: 14px;
}
</style>
