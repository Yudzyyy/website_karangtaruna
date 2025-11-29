<template>
  <div class="pt-20 bg-gray-50">
    <section class="py-20">
      <div class="container mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="section-title">Hubungi Kami</h2>
          <p class="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Mari bergabung dan berkontribusi untuk kemajuan bersama
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <!-- Contact Info -->
          <div class="card">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
            <div class="space-y-6">
              <!-- Address -->
              <div class="flex items-start">
                <div class="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white text-xl mr-4 flex-shrink-0 shadow-lg">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <div class="text-primary font-semibold mb-1">Alamat</div>
                  <div class="text-gray-700 whitespace-pre-line">{{ siteData.organization.contact.address }}</div>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start">
                <div class="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white text-xl mr-4 flex-shrink-0 shadow-lg">
                  <i class="fas fa-phone"></i>
                </div>
                <div>
                  <div class="text-primary font-semibold mb-1">Telepon</div>
                  <div class="text-gray-700">{{ siteData.organization.contact.phone }}</div>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start">
                <div class="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white text-xl mr-4 flex-shrink-0 shadow-lg">
                  <i class="fas fa-envelope"></i>
                </div>
                <div>
                  <div class="text-primary font-semibold mb-1">Email</div>
                  <div class="text-gray-700">{{ siteData.organization.contact.email }}</div>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div class="mt-8 pt-8 border-t border-gray-200">
              <h4 class="text-gray-900 font-semibold mb-4">Media Sosial</h4>
              <div class="flex gap-3">
                <a
                  v-for="(url, platform) in siteData.organization.social"
                  :key="platform"
                  :href="url"
                  target="_blank"
                  class="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"
                >
                  <i :class="`fab fa-${platform} text-xl`"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="card">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
            <form @submit.prevent="submitMessage" class="space-y-4">
              <div>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="Nama Lengkap"
                  required
                  class="w-full px-6 py-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-red-100 transition-all"
                />
              </div>
              <div>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="Email"
                  required
                  class="w-full px-6 py-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-red-100 transition-all"
                />
              </div>
              <div>
                <textarea
                  v-model="form.message"
                  placeholder="Pesan Anda"
                  rows="5"
                  required
                  class="w-full px-6 py-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-red-100 transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                class="w-full bg-gradient-to-r from-primary to-primary-light text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                <i class="fas fa-paper-plane mr-2"></i>
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { siteData } from '@/data/siteData'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const submitMessage = () => {
  alert(`Terima kasih ${form.name}! Pesan Anda telah dikirim.`)
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>
