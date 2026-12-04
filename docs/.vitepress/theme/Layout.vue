<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import NotFoundLinks from './components/NotFoundLinks.vue'
</script>

<template>
  <DefaultTheme.Layout>
    <template #not-found>
      <NotFoundLinks />
    </template>
  </DefaultTheme.Layout>
</template>
