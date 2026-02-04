import { createRouter, createWebHistory } from 'vue-router';
import Account from '@/views/account.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
    path: '/',
    name: 'account',
    component: Account
  }
  ],
})

export default router
