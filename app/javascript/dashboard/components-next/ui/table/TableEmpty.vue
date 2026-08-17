<script setup>
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  colspan: { type: Number, default: 1 },
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiTableEmpty' });
</script>

<template>
  <tr>
    <td
      :colspan="colspan"
      :class="
        cn('p-8 text-center align-middle text-sm text-n-slate-11', props.class)
      "
    >
      <slot />
    </td>
  </tr>
</template>
