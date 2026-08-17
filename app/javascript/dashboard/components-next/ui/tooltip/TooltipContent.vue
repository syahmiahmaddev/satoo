<script setup>
import { computed } from 'vue';
import { TooltipContent, TooltipPortal, useForwardPropsEmits } from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  side: { type: String, default: 'top' },
  sideOffset: { type: Number, default: 6 },
  align: { type: String, default: 'center' },
  class: { type: [String, Array, Object], default: '' },
});

const emit = defineEmits(['escapeKeyDown', 'pointerDownOutside']);

defineOptions({ name: 'UiTooltipContent' });

const delegatedProps = computed(() => {
  const { class: _class, ...rest } = props;
  return rest;
});

const forwarded = useForwardPropsEmits(delegatedProps, emit);
</script>

<template>
  <TooltipPortal>
    <TooltipContent
      v-bind="forwarded"
      :class="
        cn(
          'z-50 rounded-md bg-n-slate-12 px-2 py-1 text-xs text-n-slate-1 shadow-md data-[state=delayed-open]:animate-ui-fade-in data-[state=closed]:animate-ui-fade-out',
          props.class
        )
      "
    >
      <slot />
    </TooltipContent>
  </TooltipPortal>
</template>
