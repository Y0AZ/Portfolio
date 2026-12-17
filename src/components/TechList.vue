<script setup>
import { techIcons } from '../data/techIcons'

defineProps({
  items: { type: Array, required: true }
})
</script>

<template>
  <ul class="flex flex-wrap gap-x-5 gap-y-2 text-sm">
    <li v-for="item in items" :key="item" class="flex items-center gap-2">
      <UIcon v-if="techIcons[item]" :name="techIcons[item]" mode="mask" class="size-4 shrink-0 text-primary" />
      {{ item }}
    </li>
  </ul>
</template>
