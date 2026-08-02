import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/pages/HomePage.vue'
import HistoryPage from '@/pages/HistoryPage.vue'
import ErrorPage from '@/pages/ErrorPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: 'home',
      path: '/',
      component: HomePage,
    },
    {
      name: 'history',
      path: '/history',
      component: HistoryPage,
    },
    {
      name: 'error',
      path: '/error',
      component: ErrorPage,
    },
    {
      name: 'not-found',
      path: '/:pathMatch(.*)*',
      component: NotFoundPage,
    },
  ],
})

export default router
