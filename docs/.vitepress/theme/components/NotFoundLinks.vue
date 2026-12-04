<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <main id="main-content" class="oms-not-found">
    <p class="code">404</p>
    <h1 class="title">PAGE NOT FOUND</h1>
    <div class="divider" />
    <p class="lead">
      That URL does not exist on this site. The page may have moved, or a skill may have been
      renamed.
    </p>
    <div class="actions">
      <a class="link" :href="withBase('/')">Go to the home page</a>
      <a class="link" :href="withBase('/skills/')">Browse the skill catalogue</a>
    </div>
  </main>
</template>

<style scoped>
.oms-not-found {
  padding: 64px 24px 96px;
  text-align: center;
}

.code {
  margin: 0;
  font-size: 64px;
  font-weight: 600;
  line-height: 1;
  color: var(--vp-c-brand-1);
}

.title {
  padding-top: 16px;
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2px;
}

.divider {
  margin: 24px auto 18px;
  width: 64px;
  height: 1px;
  background: var(--vp-c-divider);
}

.lead {
  max-width: 440px;
  margin: 0 auto;
  color: var(--vp-c-text-2);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  padding-top: 24px;
}

.link {
  display: inline-block;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 16px;
  padding: 4px 18px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.link:first-child {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}

.link:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-2);
}

.link:first-child:hover {
  background: var(--vp-c-brand-2);
  color: var(--vp-c-bg);
}
</style>
