import type { Props as UDescriptionsProps, Slots as UDescriptionsSlots } from './UDescriptions.vue';
import type {
  Props as UDescriptionsItemProps,
  Slots as UDescriptionsItemSlots,
} from './UDescriptionsItem.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';


declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDescriptions?: UiloComponentDefault<UDescriptionsProps, object, UDescriptionsSlots>;
    UDescriptionsItem?: UiloComponentDefault<
      UDescriptionsItemProps,
      object,
      UDescriptionsItemSlots
    >;
  }
}
