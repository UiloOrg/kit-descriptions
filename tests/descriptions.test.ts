import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import UDescriptions from '../src/UDescriptions.vue';
import UDescriptionsItem from '../src/UDescriptionsItem.vue';

const mountDescriptions = (props: Record<string, unknown> = {}) =>
  mount(UDescriptions, {
    props,
    slots: {
      default: () => [
        h(UDescriptionsItem, { label: '名称' }, { default: () => 'Launcher' }),
        h(UDescriptionsItem, { label: '状态' }, { default: () => '运行中' }),
      ],
    },
  });

describe('UDescriptions', () => {
  it('使用 dl/dt/dd 语义结构', () => {
    const wrapper = mountDescriptions();
    expect(wrapper.find('dl.u-descriptions__list').exists()).toBe(true);
    expect(wrapper.findAll('dt')).toHaveLength(2);
    expect(wrapper.findAll('dd')).toHaveLength(2);
    expect(wrapper.text()).toContain('Launcher');
  });

  it('列数写入网格样式', () => {
    const wrapper = mountDescriptions({ column: 2 });
    expect(wrapper.find('.u-descriptions__list').attributes('style')).toContain(
      '--u-descriptions-columns: 2',
    );
  });

  it('支持边框、纵向与尺寸', () => {
    const wrapper = mountDescriptions({ bordered: true, layout: 'vertical', size: 'sm' });
    expect(wrapper.classes()).toContain('is-bordered');
    expect(wrapper.classes()).toContain('u-descriptions--vertical');
    expect(wrapper.classes()).toContain('u-descriptions--sm');
    expect(wrapper.find('.u-descriptions__item').classes()).toContain('is-vertical');
  });

  it('默认显示冒号，可关闭', () => {
    expect(mountDescriptions().find('.u-descriptions__colon').exists()).toBe(true);
    expect(mountDescriptions({ colon: false }).find('.u-descriptions__colon').exists()).toBe(false);
  });

  it('描述项支持跨列', () => {
    const wrapper = mount(UDescriptions, {
      slots: {
        default: () => h(UDescriptionsItem, { label: '地址', span: 3 }, { default: () => '上海' }),
      },
    });
    expect(wrapper.find('.u-descriptions__item').attributes('style')).toContain('span 3');
  });

  it('渲染标题、附加内容与自定义标签', () => {
    const wrapper = mount(UDescriptions, {
      props: { title: '详情' },
      slots: {
        extra: () => h('span', { 'data-test': 'extra' }, '操作'),
        default: () =>
          h(
            UDescriptionsItem,
            { label: '默认' },
            {
              label: () => h('strong', { 'data-test': 'label' }, '自定义标签'),
              default: () => '内容',
            },
          ),
      },
    });
    expect(wrapper.find('.u-descriptions__title').text()).toBe('详情');
    expect(wrapper.find('[data-test="extra"]').text()).toBe('操作');
    expect(wrapper.find('[data-test="label"]').text()).toBe('自定义标签');
  });
});
