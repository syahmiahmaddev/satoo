<script setup>
import { computed } from 'vue';
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
} from 'reka-ui';
import { cn } from 'dashboard/components-next/ui/utils';

const props = defineProps({
  forceMount: { type: Boolean, default: undefined },
  trapFocus: { type: Boolean, default: undefined },
  disableOutsidePointerEvents: { type: Boolean, default: undefined },
  hideClose: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: '' },
});

const emit = defineEmits([
  'escapeKeyDown',
  'pointerDownOutside',
  'focusOutside',
  'interactOutside',
  'openAutoFocus',
  'closeAutoFocus',
]);

defineOptions({ name: 'UiDialogContent', inheritAttrs: false });

const delegatedProps = computed(() => {
  const { class: _class, hideClose: _hideClose, ...rest } = props;
  return rest;
});

const forwarded = useForwardPropsEmits(delegatedProps, emit);
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      class="fixed inset-0 z-50 bg-n-alpha-black2 backdrop-blur-[2px] data-[state=open]:animate-ui-fade-in data-[state=closed]:animate-ui-fade-out"
    />
    <DialogContent
      v-bind="{ ...forwarded, ...$attrs }"
      :class="
        cn(
          'fixed start-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-n-solid-1 p-6 outline outline-1 outline-n-weak shadow-lg data-[state=open]:animate-ui-dialog-in data-[state=closed]:animate-ui-dialog-out',
          props.class
        )
      "
    >
      <slot />

      <DialogClose
        v-if="!hideClose"
        class="absolute end-4 top-4 flex size-6 items-center justify-center rounded-md text-n-slate-11 transition-colors hover:bg-n-alpha-2 hover:text-n-slate-12 focus-visible:outline-2 focus-visible:outline-n-brand disabled:pointer-events-none"
      >
        <span class="i-lucide-x size-4" />
        <span class="sr-only">{{ $t('GENERAL.CLOSE') }}</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
