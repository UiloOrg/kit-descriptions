<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic usage</h3>
      <UDescriptions title="Deployment" :column="3">
        <UDescriptionsItem label="App name">Uilo Launcher</UDescriptionsItem>
        <UDescriptionsItem label="Version">0.2.0</UDescriptionsItem>
        <UDescriptionsItem label="Status">Running</UDescriptionsItem>
        <UDescriptionsItem label="Owner">Frontend Platform</UDescriptionsItem>
        <UDescriptionsItem label="Environment">Production</UDescriptionsItem>
        <UDescriptionsItem label="Last release">2026-11-28 14:20</UDescriptionsItem>
      </UDescriptions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Vertical without colons</h3>
      <UDescriptions layout="vertical" :colon="false" :column="2">
        <UDescriptionsItem label="Server">cn-east-1</UDescriptionsItem>
        <UDescriptionsItem label="Uptime">32 days</UDescriptionsItem>
      </UDescriptions>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
