<script setup>
import ContactLinks from './ContactLinks.vue'
import { profile } from '../data/profile'
import photo from '../assets/photo.jpg'
</script>

<template>
  <UCard as="aside" class="bg-night" :ui="{ body: 'p-6 sm:p-6' }">
    <div class="flex items-center gap-5 lg:flex-col lg:items-start">
      <img
        :src="photo"
        :alt="`Portrait de ${profile.name}`"
        width="600"
        height="800"
        class="w-24 rounded-lg object-cover lg:aspect-square lg:w-full lg:object-top"
      >
      <div>
        <h1 class="text-xl font-bold text-balance">{{ profile.name }}</h1>
        <p class="mt-1 text-sm text-balance text-toned">{{ profile.title }}</p>
      </div>
    </div>
    <ContactLinks class="mt-6" />
    <UButton
      :href="profile.cv"
      download
      block
      size="lg"
      icon="i-lucide-download"
      label="Télécharger mon CV"
      class="mt-3"
      :ui="{ leadingIcon: 'size-4' }"
    />
  </UCard>
</template>
