<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTableBody' });
</script>

<template>
  <tbody :class="cn('[&_tr:last-child]:border-0', props.class)">
    <slot />
  </tbody>
</template>
