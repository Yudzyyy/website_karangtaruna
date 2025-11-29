<template>
  <nav class="fixed top-0 left-0 right-0 bg-white z-50 shadow-lg">
    <div class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-4 group">
          <div class="w-12 h-12 rounded-full overflow-hidden shadow-lg">
            <img 
              src="@/assets/images/logo.png" 
              alt="Logo KARTADU" 
              class="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-900">{{ siteData.organization.name }}</h1>
            <p class="text-xs text-gray-600">{{ siteData.organization.fullName }}</p>
          </div>
        </router-link>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="nav-link text-gray-700 hover:text-primary cursor-pointer font-medium transition-colors"
            active-class="text-primary active"
          >
            {{ item.name }}
          </router-link>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="toggleMobileMenu" class="md:hidden text-gray-700">
          <i :class="mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-2xl"></i>
        </button>
      </div>

      <!-- Mobile Menu -->
      <transition name="slide-down">
        <div v-if="mobileMenuOpen" class="md:hidden mt-4 space-y-2">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            @click="closeMobileMenu"
            class="block py-3 px-4 text-gray-700 hover:bg-red-50 hover:text-primary rounded-lg cursor-pointer transition-all"
            active-class="bg-red-50 text-primary"
          >
            {{ item.name }}
          </router-link>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { siteData } from '@/data/siteData'

const mobileMenuOpen = ref(false)

const menuItems = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang', path: '/tentang' },
  { name: 'Program', path: '/program' },
  { name: 'Struktur', path: '/struktur' },
  { name: 'Galeri', path: '/galeri' },
  { name: 'Peta', path: '/peta' },
  { name: 'Kontak', path: '/kontak' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
