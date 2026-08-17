<script setup>
import { useMessageFormatter } from 'shared/composables/useMessageFormatter';

defineProps({
  shortCode: { type: String, required: true },
  content: { type: String, default: '' },
});

defineOptions({ name: 'CannedResponseCell' });

const { getPlainText } = useMessageFormatter();
</script>

<template>
  <div class="flex flex-col gap-2 min-w-0">
    <span class="text-heading-3 text-n-slate-12 truncate block">
      {{ shortCode }}
    </span>
    <p class="text-body-main text-n-slate-11 line-clamp-5">
      {{ getPlainText(content) }}
    </p>
  </div>
</template>
