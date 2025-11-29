import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/tentang',
      name: 'tentang',
      component: () => import('@/views/TentangView.vue')
    },
    {
      path: '/program',
      name: 'program',
      component: () => import('@/views/ProgramView.vue')
    },
    {
      path: '/struktur',
      name: 'struktur',
      component: () => import('@/views/StrukturView.vue')
    },
    {
      path: '/galeri',
      name: 'galeri',
      component: () => import('@/views/GaleriView.vue')
    },
    {
      path: '/peta',
      name: 'peta',
      component: () => import('@/views/PetaView.vue')
    },
    {
      path: '/kontak',
      name: 'kontak',
      component: () => import('@/views/KontakView.vue')
    }
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
