<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTableCell' });
</script>

<template>
  <td
    :class="
      cn(
        'p-5 align-middle text-n-slate-11 [&:has([role=checkbox])]:pe-0',
        props.class
      )
    "
  >
    <slot />
  </td>
</template>
