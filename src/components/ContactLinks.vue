<script setup>
import { contacts } from '../data/profile'
</script>

<template>
  <ul class="grid grid-cols-2 gap-2.5">
    <li v-for="contact in contacts" :key="contact.label">
      <UButton
        :href="contact.href"
        :label="contact.label"
        color="neutral"
        variant="soft"
        size="lg"
        block
        class="rounded-xl border border-white/5 px-2 py-2.5 text-toned shadow-raised transition duration-200 hover:-translate-y-[3px] hover:border-primary/30 hover:bg-accented hover:text-primary hover:shadow-raised-hover focus-visible:-translate-y-[3px] focus-visible:text-primary active:-translate-y-px active:bg-accented motion-reduce:transform-none motion-reduce:transition-none"
      >
        <template #leading>
          <UIcon :name="contact.icon" mode="mask" class="size-4 shrink-0" />
        </template>
      </UButton>
    </li>
  </ul>
</template>
