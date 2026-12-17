<script setup>
import SectionCard from '../SectionCard.vue'
import TechList from '../TechList.vue'
import { skills } from '../../data/skills'
</script>

<template>
  <SectionCard id="competences" title="Compétences">
    <dl class="divide-y divide-default">
      <div v-for="group in skills" :key="group.label" class="grid gap-2 py-4 first:pt-0 last:pb-0 md:grid-cols-[18ch_1fr]">
        <dt class="text-sm text-primary md:pt-1.5">{{ group.label }}</dt>
        <dd><TechList :items="group.items" /></dd>
      </div>
    </dl>
  </SectionCard>
</template>
