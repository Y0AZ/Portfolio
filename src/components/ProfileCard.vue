<script setup>
import ContactLinks from './ContactLinks.vue'
import { profile } from '../data/profile'
import photo from '../assets/photo.jpg'
</script>

<template>
  <UCard as="aside" class="border border-white/10 bg-night shadow-card" :ui="{ body: 'p-5 sm:p-6' }">
    <div class="flex items-center gap-5 lg:flex-col lg:text-center">
      <img
        :src="photo"
        :alt="`Portrait de ${profile.name}`"
        width="600"
        height="800"
        class="w-24 rounded-xl object-cover ring-3 ring-primary lg:h-48 lg:w-36"
      >
      <div>
        <h1 class="text-xl font-bold text-balance">{{ profile.name }}</h1>
        <p class="mt-1 text-sm text-balance text-toned">{{ profile.title }}</p>
      </div>
    </div>
    <p class="mt-5 text-center text-sm text-balance text-toned italic">{{ profile.slogan }}</p>
    <UButton
      :href="profile.cv"
      download
      block
      size="lg"
      icon="i-lucide-download"
      label="Télécharger mon CV"
      class="mt-5"
      :ui="{ leadingIcon: 'size-4' }"
    />
    <ContactLinks class="mt-5 border-t border-default pt-5" />
  </UCard>
</template>
