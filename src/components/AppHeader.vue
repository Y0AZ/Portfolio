<script setup>
import { useActiveSection } from '../composables/useActiveSection'

const links = [
  { id: 'profil', label: 'Profil' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'formations', label: 'Formations' }
]
const active = useActiveSection(links.map((link) => link.id))
</script>

<template>
  <header class="sticky top-0 z-10 bg-night">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6">
      <a href="#" class="hidden font-bold text-primary sm:block">YOAZ</a>
      <nav aria-label="Sections" class="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ul class="flex gap-5 text-sm md:gap-8">
          <li v-for="link in links" :key="link.id">
            <a
              :href="`#${link.id}`"
              :aria-current="active === link.id ? 'true' : undefined"
              class="block border-b-2 border-transparent py-2 text-toned hover:text-primary aria-[current]:border-primary aria-[current]:text-primary"
            >{{ link.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
