<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiSkeleton' });
</script>

<template>
  <div :class="cn('animate-pulse rounded-md bg-n-alpha-2', props.class)" />
</template>
