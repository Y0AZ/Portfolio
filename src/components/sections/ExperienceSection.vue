<script setup>
import SectionCard from '../SectionCard.vue'
import TechList from '../TechList.vue'
import { experiences } from '../../data/experiences'
</script>

<template>
  <SectionCard id="experiences" title="Expériences">
    <article v-for="experience in experiences" :key="experience.title">
      <h3 class="text-lg font-semibold text-balance">{{ experience.title }}</h3>
      <p class="mt-1 text-sm text-toned">{{ experience.type }} chez {{ experience.company }}, <span class="whitespace-nowrap">{{ experience.period }}</span></p>
      <ul class="mt-4 max-w-[72ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
        <li v-for="task in experience.tasks" :key="task">{{ task }}</li>
      </ul>
      <TechList :items="experience.stack" class="mt-5" />
    </article>
  </SectionCard>
</template>
