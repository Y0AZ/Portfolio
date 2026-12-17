<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true }
})
</script>

<template>
  <UCard :id="id" as="section" :aria-labelledby="`${id}-titre`">
    <template #header>
      <h2 :id="`${id}-titre`" class="text-2xl font-bold text-primary">{{ title }}</h2>
    </template>
    <slot />
  </UCard>
</template>
