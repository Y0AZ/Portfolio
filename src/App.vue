<script setup>
import AppHeader from './components/AppHeader.vue'
import ProfileCard from './components/ProfileCard.vue'
import ProfileSection from './components/sections/ProfileSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import SkillsSection from './components/sections/SkillsSection.vue'
import EducationSection from './components/sections/EducationSection.vue'
import { profile } from './data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <AppHeader />
  <div class="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8 lg:py-8">
    <ProfileCard class="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto" />
    <main class="space-y-6 lg:space-y-8">
      <ProfileSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
    </main>
  </div>
  <footer class="px-4 pb-8 text-center text-sm text-night">© {{ year }} {{ profile.name }}</footer>
</template>
