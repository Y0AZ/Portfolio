<script setup>
import TechList from './TechList.vue'

defineProps({
  project: { type: Object, required: true }
})
</script>

<template>
  <UCard as="article" class="flex flex-col rounded-lg bg-night" :ui="{ body: 'flex grow flex-col p-5 sm:p-6' }">
    <h3 class="text-lg font-semibold">{{ project.title }}</h3>
    <p class="mt-1 text-sm text-toned">{{ project.type }}</p>
    <p class="mt-4 text-sm leading-relaxed">{{ project.description }}</p>
    <TechList :items="project.stack" class="mt-5 mb-6" />
    <div class="mt-auto flex flex-wrap gap-3">
      <UButton v-if="project.demo" :href="project.demo" label="Voir la démo" />
      <UButton :href="project.repo" color="neutral" variant="soft" label="Voir le code" />
    </div>
  </UCard>
</template>
