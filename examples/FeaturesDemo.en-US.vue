<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Bordered with spans</h3>
      <UDescriptions bordered :column="2" title="Order details">
        <template #extra>Order #A1024</template>
        <UDescriptionsItem label="Customer">Lin Ke</UDescriptionsItem>
        <UDescriptionsItem label="Phone">138 0000 0000</UDescriptionsItem>
        <UDescriptionsItem label="Address" :span="2">
          12F, 100 Century Avenue, Pudong, Shanghai
        </UDescriptionsItem>
        <UDescriptionsItem label="Notes" :span="2">
          Deliver between 9:00 and 18:00 on weekdays
        </UDescriptionsItem>
      </UDescriptions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Sizes and custom labels</h3>
      <UDescriptions size="sm" :column="2">
        <UDescriptionsItem label="Instance">
          <template #label><strong>Instance ID</strong></template>
          i-2f91c
        </UDescriptionsItem>
        <UDescriptionsItem label="Region">East China 1</UDescriptionsItem>
      </UDescriptions>
      <UDescriptions size="lg" :column="2">
        <UDescriptionsItem label="CPU">8 cores</UDescriptionsItem>
        <UDescriptionsItem label="Memory">32 GB</UDescriptionsItem>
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
