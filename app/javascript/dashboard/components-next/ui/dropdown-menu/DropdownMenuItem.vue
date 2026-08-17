<script setup>
import { computed } from 'vue';
import { DropdownMenuItem, useForwardPropsEmits } from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  disabled: { type: Boolean, default: false },
  textValue: { type: String, default: undefined },
  variant: { type: String, default: 'default' },
  class: { type: [String, Array, Object], default: '' },
});

const emit = defineEmits(['select']);

defineOptions({ name: 'UiDropdownMenuItem' });

const delegatedProps = computed(() => {
  const { class: _class, variant: _variant, ...rest } = props;
  return rest;
});

const forwarded = useForwardPropsEmits(delegatedProps, emit);
</script>

<template>
  <DropdownMenuItem
    v-bind="forwarded"
    :class="
      cn(
        'relative flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-n-alpha-2 data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        variant === 'destructive'
          ? 'text-n-ruby-11 data-[highlighted]:bg-n-ruby-9/10'
          : 'text-n-slate-12',
        props.class
      )
    "
  >
    <slot />
  </DropdownMenuItem>
</template>
