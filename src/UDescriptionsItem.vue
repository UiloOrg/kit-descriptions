<script lang="ts">
/** 描述项属性。
 * @en Description item props. */
export interface Props {
  /** 标签文本。
   * @en Label text. */
  label: string;
  /**
   * 占用列数。
   * @default 1
   * @en Number of columns to span.
   */
  span?: number;
}

/** 描述项插槽。
 * @en Description item slots. */
export interface Slots {
  /** 内容。
   * @en Value content. */
  default: () => unknown;
  /** 自定义标签。
   * @en Custom label. */
  label: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps, useInputMode } from '@uilo/kit-config';
import { computed, inject } from 'vue';

import { DESCRIPTIONS_KEY } from './UDescriptions.vue';

const rawProps = withDefaults(defineProps<Props>(), { span: 1 });
const props = useComponentProps('UDescriptionsItem', rawProps);
defineSlots<Slots>();

const context = inject(DESCRIPTIONS_KEY, null);
const layout = computed(() => context?.layout.value ?? 'horizontal');
const colon = computed(() => context?.colon.value ?? true);
const bordered = computed(() => context?.bordered.value ?? false);
const inputMode = useInputMode();
const itemStyle = computed(() => ({
  gridColumn: `span ${inputMode.value.compactTouch ? 1 : Math.max(1, props.span)}`,
}));
</script>

<template>
  <div
    class="u-descriptions__item"
    :class="{ 'is-vertical': layout === 'vertical', 'is-bordered': bordered }"
    :style="itemStyle"
  >
    <dt class="u-descriptions__label">
      <slot name="label">{{ label }}</slot>
      <span v-if="colon" class="u-descriptions__colon" aria-hidden="true">:</span>
    </dt>
    <dd class="u-descriptions__value"><slot /></dd>
  </div>
</template>

<style scoped>
.u-descriptions__item {
  display: grid;
  grid-template-columns: minmax(var(--uilo-size-72), max-content) minmax(0, 1fr);
  gap: var(--uilo-space-2);
  align-items: baseline;
  min-width: 0;
}

.u-descriptions__item.is-vertical {
  grid-template-columns: minmax(0, 1fr);
  gap: var(--uilo-space-1);
}

.u-descriptions__item.is-bordered {
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-right: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-descriptions__item.is-bordered.is-vertical {
  gap: var(--uilo-space-1);
}

.u-descriptions__label {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

.u-descriptions__item.is-bordered .u-descriptions__label {
  padding: 0;
}

.u-descriptions__colon {
  margin-inline-start: var(--uilo-pixel-offset);
}

.u-descriptions__value {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

.u-descriptions__item.is-vertical .u-descriptions__value {
  color: var(--uilo-color-text-primary);
}

@media (width <= 640px) {
  .u-descriptions.is-bordered .u-descriptions__item {
    border-right: 0;
  }
}
</style>
