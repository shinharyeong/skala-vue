<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="dashboard-card">
    <h3 v-if="title" class="dashboard-card__title">{{ title }}</h3>
    <slot />
  </section>
</template>

<style scoped>
.dashboard-card {
  margin-bottom: 20px;
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background-color: #fafafa;
}

.dashboard-card__title {
  margin-top: 0;
}
</style>
