<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTableRow' });
</script>

<template>
  <tr
    :class="
      cn(
        'border-b border-n-weak transition-colors hover:bg-n-alpha-1 data-[state=selected]:bg-n-alpha-2',
        props.class
      )
    "
  >
    <slot />
  </tr>
</template>
