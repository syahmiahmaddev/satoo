<script setup>
import { Label } from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  for: { type: String, default: undefined },
  as: { type: [String, Object], default: 'label' },
  asChild: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiLabel' });
</script>

<template>
  <Label
    :for="props.for"
    :as="as"
    :as-child="asChild"
    :class="
      cn(
        'text-sm font-medium leading-none text-n-slate-12 peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        props.class
      )
    "
  >
    <slot />
  </Label>
</template>
