<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础用法</h3>
      <UDescriptions title="部署信息" :column="3">
        <UDescriptionsItem label="应用名称">Uilo Launcher</UDescriptionsItem>
        <UDescriptionsItem label="版本">0.2.0</UDescriptionsItem>
        <UDescriptionsItem label="状态">运行中</UDescriptionsItem>
        <UDescriptionsItem label="负责人">前端平台组</UDescriptionsItem>
        <UDescriptionsItem label="环境">生产</UDescriptionsItem>
        <UDescriptionsItem label="最近发布">2026-11-28 14:20</UDescriptionsItem>
      </UDescriptions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">纵向与无冒号</h3>
      <UDescriptions layout="vertical" :colon="false" :column="2">
        <UDescriptionsItem label="服务器">cn-east-1</UDescriptionsItem>
        <UDescriptionsItem label="运行时长">32 天</UDescriptionsItem>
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
