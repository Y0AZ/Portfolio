<script setup>
import SectionCard from '../SectionCard.vue'
import { profile } from '../../data/profile'
</script>

<template>
  <SectionCard id="profil" title="Profil">
    <div class="max-w-[72ch] space-y-4 leading-relaxed">
      <p v-for="paragraph in profile.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </div>
    <dl class="mt-6 grid gap-x-6 gap-y-2 border-t border-default pt-6 text-sm sm:grid-cols-[10ch_1fr]">
      <template v-for="fact in profile.facts" :key="fact.label">
        <dt class="text-primary">{{ fact.label }}</dt>
        <dd class="mb-2 sm:mb-0">{{ fact.value }}</dd>
      </template>
    </dl>
  </SectionCard>
</template>
