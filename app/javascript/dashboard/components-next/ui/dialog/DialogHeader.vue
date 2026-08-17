<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiDialogHeader' });
</script>

<template>
  <div :class="cn('flex flex-col gap-1.5 text-start', props.class)">
    <slot />
  </div>
</template>
