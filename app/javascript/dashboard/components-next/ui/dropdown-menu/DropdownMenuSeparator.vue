<script setup>
import { DropdownMenuSeparator } from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  class: { type: [String, Array, Object], default: '' },
});

defineOptions({ name: 'UiDropdownMenuSeparator' });
</script>

<template>
  <DropdownMenuSeparator
    :class="cn('-mx-1 my-1 h-px bg-n-weak', props.class)"
  />
</template>
