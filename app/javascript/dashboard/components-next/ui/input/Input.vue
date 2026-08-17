<script setup>
import { useVModel } from '@vueuse/core';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  defaultValue: { type: [String, Number], default: undefined },
  class: { type: [String, Array, Object], default: '' },
});

const emit = defineEmits(['update:modelValue']);

defineOptions({ name: 'UiInput' });

const modelValue = useVModel(props, 'modelValue', emit, {
  passive: true,
  defaultValue: props.defaultValue,
});
</script>

<template>
  <input
    v-model="modelValue"
    :class="
      cn(
        'flex h-10 w-full rounded-lg border-0 bg-n-alpha-black2 px-3 py-2 text-sm text-n-slate-12 outline outline-1 outline-n-weak transition-all duration-100 ease-out placeholder:text-n-slate-10 focus-visible:outline-2 focus-visible:outline-n-brand disabled:cursor-not-allowed disabled:opacity-50',
        props.class
      )
    "
  />
</template>
