<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="gallery-demo">
    <UDescriptions :column="2" size="sm">
      <UDescriptionsItem label="状态">运行中</UDescriptionsItem>
      <UDescriptionsItem label="版本">0.2.0</UDescriptionsItem>
      <UDescriptionsItem label="区域">华东 1</UDescriptionsItem>
      <UDescriptionsItem label="实例">8 核</UDescriptionsItem>
    </UDescriptions>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-descriptions__item) {
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
}

.gallery-demo :deep(.u-descriptions__label),
.gallery-demo :deep(.u-descriptions__value) {
  font-size: var(--uilo-font-size-12);
}
</style>
