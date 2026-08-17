<script setup>
import { computed } from 'vue';
import {
  DropdownMenuContent,
  DropdownMenuPortal,
  useForwardPropsEmits,
} from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  side: { type: String, default: 'bottom' },
  sideOffset: { type: Number, default: 4 },
  align: { type: String, default: 'end' },
  class: { type: [String, Array, Object], default: '' },
});

const emit = defineEmits([
  'escapeKeyDown',
  'pointerDownOutside',
  'focusOutside',
  'interactOutside',
  'closeAutoFocus',
]);

defineOptions({ name: 'UiDropdownMenuContent' });

const delegatedProps = computed(() => {
  const { class: _class, ...rest } = props;
  return rest;
});

const forwarded = useForwardPropsEmits(delegatedProps, emit);
</script>

<template>
  <DropdownMenuPortal>
    <DropdownMenuContent
      v-bind="forwarded"
      :class="
        cn(
          'z-50 min-w-[10rem] overflow-hidden rounded-lg bg-n-solid-1 p-1 outline outline-1 outline-n-weak shadow-md data-[state=open]:animate-ui-fade-in data-[state=closed]:animate-ui-fade-out',
          props.class
        )
      "
    >
      <slot />
    </DropdownMenuContent>
  </DropdownMenuPortal>
</template>
