<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
  containerClass: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTable' });
</script>

<template>
  <div :class="cn('relative w-full overflow-auto', containerClass)">
    <table :class="cn('w-full caption-bottom text-sm', props.class)">
      <slot />
    </table>
  </div>
</template>
