<script setup>
import { computed } from 'vue';
import { DialogTitle, useForwardProps } from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  as: { type: [String, Object], default: 'h2' },
  asChild: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiDialogTitle' });

const delegatedProps = computed(() => {
  const { class: _class, ...rest } = props;
  return rest;
});

const forwarded = useForwardProps(delegatedProps);
</script>

<template>
  <DialogTitle
    v-bind="forwarded"
    :class="
      cn('text-base font-medium text-n-slate-12 tracking-tight', props.class)
    "
  >
    <slot />
  </DialogTitle>
</template>
