<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'

const showExercises = ref(false)
</script>

<template>
  <div class="exercise-toggle">
    <span class="exercise-toggle__label">🧪 다른 실습 메뉴</span>
    <el-switch v-model="showExercises" />
  </div>

  <header v-if="showExercises">
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/sample-one">SampleOne</RouterLink>
        <RouterLink to="/sample-two">SampleTwo</RouterLink>
        <RouterLink to="/code-challenge">CodeChallenge</RouterLink>
        <RouterLink to="/event-handler-example">EventHandlerExample</RouterLink>
        <RouterLink to="/event-object-example">EventObjectExample</RouterLink>
        <RouterLink to="/event-modifier-example">EventModifierExample</RouterLink>
        <RouterLink to="/weather-mockup">WeatherMockup</RouterLink>
        <RouterLink to="/composition-code-challenge">CompositionCodeChallenge</RouterLink>
        <RouterLink to="/weather-composition">WeatherComposition</RouterLink>
        <RouterLink to="/weather-parent">WeatherParent</RouterLink>
        <RouterLink to="/weather-stats">WeatherStats</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
.exercise-toggle {
  position: fixed;
  top: 14px;
  right: 14px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: var(--toss-radius-pill);
  background: var(--toss-card);
  box-shadow: var(--toss-shadow-sm);
}

.exercise-toggle__label {
  color: var(--toss-text-secondary);
  font-size: 12px;
  font-weight: 600;
}

header {
  line-height: 1.5;
  max-height: 100vh;
  padding: 60px 20px 20px;
  max-width: 1280px;
  margin: 0 auto;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
