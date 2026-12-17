<script setup>
import { ref } from 'vue'
import { useActiveSection } from '../composables/useActiveSection'
import { profile } from '../data/profile'

const links = [
  { id: 'profil', label: 'Profil' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'formations', label: 'Formations' }
]
const active = useActiveSection(links.map((link) => link.id))
const menuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-10 bg-night" @keydown.esc="menuOpen = false">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
      <a href="#profil" class="rounded-lg bg-black/25 px-3 py-1.5 font-display font-semibold text-primary shadow-hollow">
        {{ profile.status }}
      </a>
      <UButton
        class="lg:hidden"
        color="neutral"
        variant="ghost"
        size="xl"
        :icon="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
        :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
        :aria-expanded="menuOpen"
        aria-controls="menu"
        @click="menuOpen = !menuOpen"
      />
      <nav
        id="menu"
        aria-label="Sections"
        class="absolute inset-x-0 top-full border-t border-default bg-night px-4 py-3 shadow-card sm:px-6 lg:static lg:block lg:border-0 lg:p-0 lg:shadow-none"
        :class="{ hidden: !menuOpen }"
      >
        <ul class="lg:flex lg:gap-8 lg:text-sm">
          <li v-for="link in links" :key="link.id">
            <a
              :href="`#${link.id}`"
              :aria-current="active === link.id ? 'true' : undefined"
              class="block border-l-2 border-transparent py-3 pl-4 text-toned hover:text-primary aria-[current]:border-primary aria-[current]:text-primary lg:border-b-2 lg:border-l-0 lg:py-2 lg:pl-0"
              @click="menuOpen = false"
            >{{ link.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
