<template>
  <h2 class="section-title">
    <span class="title-pair">
      <span>{{ section.label }}</span>
      <span class="title-translation"><span class="title-slash" aria-hidden="true">/</span> <bdi lang="fa" dir="rtl">{{ section.persian }}</bdi></span>
    </span>
    <span class="section-rule" aria-hidden="true">
      <svg :class="section.detail" focusable="false"><use :href="'/kashan-motifs.svg#' + section.detail" width="100%" height="100%" /></svg>
    </span>
  </h2>
</template>

<script setup lang="ts">
import { profileSections } from '~/data/profileSections'

const props = defineProps<{ sectionId: typeof profileSections[number]['id'] }>()
const section = computed(() => profileSections.find(item => item.id === props.sectionId)!)
</script>
