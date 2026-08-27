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
  margin-bottom: 16px;
  padding: 20px;
  border-radius: var(--toss-radius-lg);
  background-color: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.dashboard-card__title {
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 700;
  color: var(--toss-text);
}
</style>
