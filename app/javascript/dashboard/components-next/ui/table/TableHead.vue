<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTableHead' });
</script>

<template>
  <th
    :class="
      cn(
        'h-11 px-5 text-start align-middle text-sm font-medium text-n-slate-12 [&:has([role=checkbox])]:pe-0',
        props.class
      )
    "
  >
    <slot />
  </th>
</template>
