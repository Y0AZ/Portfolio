<script setup>
import { contacts } from '../data/profile'
</script>

<template>
  <ul class="grid grid-cols-2 gap-3">
    <li v-for="contact in contacts" :key="contact.label">
      <UButton :href="contact.href" color="neutral" variant="soft" size="lg" block :label="contact.label">
        <template #leading>
          <UIcon :name="contact.icon" mode="mask" class="size-4 shrink-0" />
        </template>
      </UButton>
    </li>
  </ul>
</template>
