<script setup>
import SectionCard from '../SectionCard.vue'
import ProjectCard from '../ProjectCard.vue'
import { projects } from '../../data/projects'
</script>

<template>
  <SectionCard id="projets" title="Projets">
    <div class="grid gap-5 xl:grid-cols-2">
      <ProjectCard v-for="project in projects" :key="project.title" :project="project" />
    </div>
  </SectionCard>
</template>
