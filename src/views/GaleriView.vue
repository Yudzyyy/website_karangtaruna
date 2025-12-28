<template>
  <div class="pt-20 bg-gray-50">
    <section class="container mx-auto px-6 py-20">
      
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-extrabold">
          Galeri Kegiatan
        </h2>
        <p class="text-gray-600 mt-4">
          Dokumentasi kegiatan {{ siteData.organization.name }}
        </p>
      </div>

      <!-- Gallery -->
      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="(item, i) in siteData.gallery"
          :key="i"
          class="rounded-2xl overflow-hidden shadow-lg"
        >
          <img
            :src="item.image"
            :alt="item.title"
            class="w-full h-64 object-cover"
          />
          <div class="p-4">
            <h3 class="font-bold">{{ item.title }}</h3>
            <p class="text-sm text-gray-500">{{ item.date }}</p>
          </div>
        </div>
      </div>

    </section>
  </div>
</template>

<script setup>
import { siteData } from '@/data/siteData'
</script>
