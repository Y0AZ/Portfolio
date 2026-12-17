<script setup>
import SectionCard from '../SectionCard.vue'
import { education } from '../../data/education'
</script>

<template>
  <SectionCard id="formations" title="Formations">
    <UTimeline
      :items="education"
      size="3xs"
      :ui="{
        item: 'last:*:pb-0',
        indicator: 'mt-1.5 bg-primary',
        separator: 'bg-accented',
        date: 'text-sm',
        title: 'text-base font-semibold'
      }"
    />
  </SectionCard>
</template>
