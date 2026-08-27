import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../weather/views/WeatherHomeView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../weather/views/WeatherAboutView.vue'),
    },
    {
      path: '/sample-one',
      name: 'sample-one',
      component: () => import('../components/practices/basic/SampleOne.vue'),
    },
    {
      path: '/sample-two',
      name: 'sample-two',
      component: () => import('../components/practices/basic/SampleTwo.vue'),
    },
    {
      path: '/code-challenge',
      name: 'code-challenge',
      component: () => import('../components/practices/basic/CodeChallenge.vue'),
    },
    {
      path: '/event-handler-example',
      name: 'event-handler-example',
      component: () => import('../components/practices/basic/EventHandlerExample.vue'),
    },
    {
      path: '/event-object-example',
      name: 'event-object-example',
      component: () => import('../components/practices/basic/EventObjectExample.vue'),
    },
    {
      path: '/event-modifier-example',
      name: 'event-modifier-example',
      component: () => import('../components/practices/basic/EventModifierExample.vue'),
    },
    {
      path: '/weather-mockup',
      name: 'weather-mockup',
      component: () => import('../components/practices/basic/WeatherMockup.vue'),
    },
    {
      path: '/composition-code-challenge',
      name: 'composition-code-challenge',
      component: () => import('../components/practices/composition/CompositionCodeChallenge.vue'),
    },
    {
      path: '/weather-composition',
      name: 'weather-composition',
      component: () => import('../components/practices/composition/WeatherComposition.vue'),
    },
    {
      path: '/weather-parent',
      name: 'weather-parent',
      component: () => import('../components/practices/component/WeatherParent.vue'),
    },
    {
      path: '/weather/:cityId',
      name: 'weather-detail',
      component: () => import('../weather/views/WeatherDetailView.vue'),
    },
    {
      path: '/weather-stats',
      name: 'weather-stats',
      component: () => import('../weather/views/WeatherStatsView.vue'),
    },
    {
      // Catch-all Route: 정의되지 않은 모든 경로를 404 페이지로 연결 (반드시 배열의 마지막에 위치)
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../weather/views/NotFoundView.vue'),
    },
  ],
})

export default router
