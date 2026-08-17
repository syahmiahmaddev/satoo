<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTableHeader' });
</script>

<template>
  <thead :class="cn('sticky top-0 z-10 bg-n-slate-1', props.class)">
    <slot />
  </thead>
</template>
