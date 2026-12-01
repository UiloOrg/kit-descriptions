<script setup lang="ts">
import { UDescriptions, UDescriptionsItem } from '@uilo/kit-descriptions';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">带边框与跨列</h3>
      <UDescriptions bordered :column="2" title="订单详情">
        <template #extra>订单号 #A1024</template>
        <UDescriptionsItem label="客户名称">林可</UDescriptionsItem>
        <UDescriptionsItem label="联系电话">138 0000 0000</UDescriptionsItem>
        <UDescriptionsItem label="收货地址" :span="2">
          上海市浦东新区世纪大道 100 号 12 层
        </UDescriptionsItem>
        <UDescriptionsItem label="备注" :span="2"> 工作日 9:00 至 18:00 配送 </UDescriptionsItem>
      </UDescriptions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">尺寸与自定义标签</h3>
      <UDescriptions size="sm" :column="2">
        <UDescriptionsItem label="实例">
          <template #label><strong>实例 ID</strong></template>
          i-2f91c
        </UDescriptionsItem>
        <UDescriptionsItem label="区域">华东 1</UDescriptionsItem>
      </UDescriptions>
      <UDescriptions size="lg" :column="2">
        <UDescriptionsItem label="CPU">8 核</UDescriptionsItem>
        <UDescriptionsItem label="内存">32 GB</UDescriptionsItem>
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
