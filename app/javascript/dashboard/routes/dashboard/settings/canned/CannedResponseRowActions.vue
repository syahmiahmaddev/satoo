<script setup>
import { useI18n } from 'vue-i18n';
import { Button } from 'dashboard/components-next/ui/button';

defineProps({
  isDeleting: { type: Boolean, default: false },
});

defineEmits(['edit', 'delete']);

defineOptions({ name: 'CannedResponseRowActions' });

const { t } = useI18n();
</script>

<template>
  <div class="flex justify-end gap-3 flex-shrink-0">
    <Button
      v-tooltip.top="t('CANNED_MGMT.EDIT.BUTTON_TEXT')"
      variant="secondary"
      size="icon-sm"
      :aria-label="t('CANNED_MGMT.EDIT.BUTTON_TEXT')"
      @click="$emit('edit')"
    >
      <span class="i-woot-edit-pen size-4" />
    </Button>
    <Button
      v-tooltip.top="t('CANNED_MGMT.DELETE.BUTTON_TEXT')"
      variant="secondary"
      size="icon-sm"
      class="hover:bg-n-ruby-2 hover:text-n-ruby-11"
      :disabled="isDeleting"
      :aria-label="t('CANNED_MGMT.DELETE.BUTTON_TEXT')"
      @click="$emit('delete')"
    >
      <span
        :class="
          isDeleting ? 'i-lucide-loader-circle animate-spin' : 'i-woot-bin'
        "
        class="size-4"
      />
    </Button>
  </div>
</template>
