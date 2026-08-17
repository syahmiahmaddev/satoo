<script setup>
import { cn } from 'dashboard/components-next/ui/utils';
import { badgeVariants } from './index.js';

const props = defineProps({
  variant: { type: String, default: 'default' },
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiBadge' });
</script>

<template>
  <div :class="cn(badgeVariants({ variant }), props.class)">
    <slot />
  </div>
</template>
