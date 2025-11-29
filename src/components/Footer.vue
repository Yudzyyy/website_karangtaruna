<template>
  <footer class="bg-gray-900 text-white py-12">
    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-4 gap-8 mb-8">
        <!-- About -->
        <div>
          <div class="flex items-center space-x-3 mb-4">
            <div class="w-12 h-12 rounded-full overflow-hidden">
              <img 
                src="@/assets/images/logo.png" 
                alt="Logo KARTADU" 
                class="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 class="font-bold text-lg">{{ siteData.organization.name }}</h3>
              <p class="text-xs text-gray-400">{{ siteData.organization.fullName }}</p>
            </div>
          </div>
          <p class="text-gray-400 text-sm">
            {{ siteData.organization.description }}
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-semibold text-lg mb-4">Menu Cepat</h3>
          <div class="space-y-2">
            <router-link
              v-for="item in menuItems.slice(0, 4)"
              :key="item.path"
              :to="item.path"
              class="block text-gray-400 hover:text-white cursor-pointer transition-colors text-sm"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>

        <!-- Programs -->
        <div>
          <h3 class="font-semibold text-lg mb-4">Program</h3>
          <div class="space-y-2">
            <div
              v-for="program in siteData.programs.slice(0, 4)"
              :key="program.title"
              class="block text-gray-400 hover:text-white cursor-pointer transition-colors text-sm"
            >
              {{ program.title }}
            </div>
          </div>
        </div>

        <!-- Newsletter -->
        <div>
          <h3 class="font-semibold text-lg mb-4">Newsletter</h3>
          <p class="text-gray-400 text-sm mb-4">Dapatkan update kegiatan terbaru</p>
          <form @submit.prevent="subscribeNewsletter" class="flex">
            <input
              v-model="email"
              type="email"
              placeholder="Email Anda"
              class="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white border-0 focus:outline-none text-sm"
              required
            />
            <button
              type="submit"
              class="bg-gradient-to-r from-primary to-accent px-4 py-2 rounded-r-lg font-semibold hover:shadow-lg transition-all"
            >
              <i class="fas fa-arrow-right"></i>
            </button>
          </form>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-800 pt-8 text-center">
        <p class="text-gray-400 text-sm">
          &copy; 2024 {{ siteData.organization.name }} - {{ siteData.organization.fullName }}.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { siteData } from '@/data/siteData'

const email = ref('')

const menuItems = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang', path: '/tentang' },
  { name: 'Program', path: '/program' },
  { name: 'Struktur', path: '/struktur' }
]

const subscribeNewsletter = () => {
  alert(`Terima kasih! Email ${email.value} telah terdaftar.`)
  email.value = ''
}
</script>
