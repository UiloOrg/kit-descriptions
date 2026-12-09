<script lang="ts">
/** 描述列表尺寸。
 * @en Descriptions size. */
export type DescriptionsSize = 'sm' | 'md' | 'lg';

/** 标签与内容排列。
 * @en Label and value layout. */
export type DescriptionsLayout = 'horizontal' | 'vertical';

/** 描述列表属性。
 * @en Descriptions props. */
export interface Props {
  /** 标题。
   * @en Title. */
  title?: string;
  /**
   * 列数。
   * @default 3
   * @en Column count.
   */
  column?: number;
  /**
   * 是否显示边框。
   * @default false
   * @en Whether to show borders.
   */
  bordered?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: DescriptionsSize;
  /**
   * 标签与内容的排列方式。
   * @default 'horizontal'
   * @en Label and value layout.
   */
  layout?: DescriptionsLayout;
  /**
   * 标签后是否显示冒号。
   * @default true
   * @en Whether to show a colon after the label.
   */
  colon?: boolean;
}

/** 描述列表插槽。
 * @en Descriptions slots. */
export interface Slots {
  /** 描述项列表。
   * @en Description item list. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
  /** 标题右侧的附加内容。
   * @en Extra content next to the title. */
  extra: () => unknown;
}

/** 描述列表上下文。 */
export interface DescriptionsContext {
  layout: ComputedRef<DescriptionsLayout>;
  colon: ComputedRef<boolean>;
  bordered: ComputedRef<boolean>;
}

/** 描述列表上下文注入键。 */
export const DESCRIPTIONS_KEY: InjectionKey<DescriptionsContext> = Symbol.for('uilo-descriptions');
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed, provide, type ComputedRef, type InjectionKey } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  title: '',
  size: 'md',
  column: 3,
  bordered: false,
  layout: 'horizontal',
  colon: true,
});
const props = useComponentProps('UDescriptions', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'] as const, 'UDescriptions');
defineSlots<Slots>();

const resolvedLayout = computed(() => props.layout);
const resolvedColon = computed(() => props.colon);
const resolvedBordered = computed(() => props.bordered);
provide(DESCRIPTIONS_KEY, {
  layout: resolvedLayout,
  colon: resolvedColon,
  bordered: resolvedBordered,
});

const listStyle = computed(() => ({
  '--u-descriptions-columns': String(Math.max(1, props.column)),
}));
</script>

<template>
  <div
    class="u-descriptions"
    :class="[
      `u-descriptions--${resolvedSize}`,
      `u-descriptions--${resolvedLayout}`,
      { 'is-bordered': resolvedBordered },
    ]"
  >
    <div v-if="title || $slots.title || $slots.extra" class="u-descriptions__header">
      <div class="u-descriptions__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="$slots.extra" class="u-descriptions__extra"><slot name="extra" /></div>
    </div>
    <dl class="u-descriptions__list" :style="listStyle">
      <slot />
    </dl>
  </div>
</template>

<style scoped>
.u-descriptions {
  container-type: inline-size;
  container-name: u-descriptions;
  font-family: var(--uilo-font-sans);
}

.u-descriptions__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--uilo-space-3);
  margin-bottom: var(--uilo-space-3);
}

.u-descriptions__title {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
}

.u-descriptions--sm .u-descriptions__title {
  font-size: var(--uilo-font-size-13);
}

.u-descriptions--lg .u-descriptions__title {
  font-size: var(--uilo-font-size-16);
}

.u-descriptions__extra {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.u-descriptions__list {
  display: grid;
  grid-template-columns: repeat(var(--u-descriptions-columns, 3), minmax(0, 1fr));
  gap: var(--uilo-space-3) var(--uilo-space-4);
  margin: 0;
}

.u-descriptions.is-bordered .u-descriptions__list {
  gap: 0;
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

@media (width <= 640px) {
  .u-descriptions__list {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container u-descriptions (width <= 640px) {
  .u-descriptions__list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
