<template>
  <div class="pt-20 bg-gray-50 min-h-screen">
    <section class="py-20">
      <div class="container mx-auto px-6">

        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-extrabold mb-4">
            Program <span class="text-primary">Unggulan</span>
          </h2>
          <p class="text-gray-600 text-lg max-w-2xl mx-auto">
            Berbagai kegiatan positif untuk pengembangan diri dan kemajuan dusun
          </p>
        </div>

        <!-- Programs Grid -->
        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="program in siteData.programs"
            :key="program.title"
            class="bg-white rounded-3xl shadow-lg overflow-hidden group transition hover:-translate-y-2"
          >
            <!-- Foto Program -->
            <div class="relative h-48 overflow-hidden">
              <img
                :src="program.image"
                :alt="program.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-black/30"></div>
            </div>

            <!-- Icon -->
            <div
              class="w-20 h-20 bg-gradient-to-br from-primary to-accent
                     rounded-2xl flex items-center justify-center text-white text-4xl
                     shadow-xl -mt-10 ml-6 relative z-10"
            >
              <i :class="program.icon"></i>
            </div>

            <!-- Content -->
            <div class="px-6 pb-8 mt-4">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                {{ program.title }}
              </h3>
              <p class="text-gray-600 mb-6 leading-relaxed">
                {{ program.description }}
              </p>

              <div class="flex items-center text-primary font-semibold">
                <i class="fas fa-calendar-alt mr-2"></i>
                <span>{{ program.frequency }}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
import { siteData } from '@/data/siteData'
</script>
