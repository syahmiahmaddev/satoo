<script setup>
import { computed } from 'vue';
import { DialogDescription, useForwardProps } from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  as: { type: [String, Object], default: 'p' },
  asChild: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiDialogDescription' });

const delegatedProps = computed(() => {
  const { class: _class, ...rest } = props;
  return rest;
});

const forwarded = useForwardProps(delegatedProps);
</script>

<template>
  <DialogDescription
    v-bind="forwarded"
    :class="cn('text-sm text-n-slate-11', props.class)"
  >
    <slot />
  </DialogDescription>
</template>
