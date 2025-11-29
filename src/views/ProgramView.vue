<template>
  <div class="pt-20 bg-gray-50">
    <section class="py-20">
      <div class="container mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="section-title">Program Unggulan</h2>
          <p class="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Berbagai kegiatan positif untuk pengembangan diri dan kemajuan dusun
          </p>
        </div>

        <!-- Programs Grid -->
        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="program in siteData.programs"
            :key="program.title"
            class="card group"
          >
            <div class="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white text-4xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
              <i :class="program.icon"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">{{ program.title }}</h3>
            <p class="text-gray-600 mb-6 leading-relaxed">{{ program.description }}</p>
            <div class="flex items-center text-primary font-semibold">
              <i class="fas fa-calendar-alt mr-2"></i>
              <span>{{ program.frequency }}</span>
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
