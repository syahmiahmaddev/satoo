<script setup>
import { Button } from './index.js';

const VARIANTS = [
  'default',
  'destructive',
  'outline',
  'secondary',
  'faded',
  'ghost',
  'link',
];
const SIZES = ['xs', 'sm', 'default', 'lg'];
const ICON_SIZES = ['icon-xs', 'icon-sm', 'icon'];
</script>

<template>
  <Story title="UI/Button" :layout="{ type: 'grid', width: '800px' }">
    <Variant title="Variants">
      <div class="flex flex-wrap gap-2 p-4 bg-n-background">
        <Button v-for="variant in VARIANTS" :key="variant" :variant="variant">
          {{ variant }}
        </Button>
      </div>
    </Variant>

    <Variant title="Sizes">
      <div class="flex flex-wrap items-center gap-2 p-4 bg-n-background">
        <Button v-for="size in SIZES" :key="size" :size="size">
          {{ size }}
        </Button>
      </div>
    </Variant>

    <Variant title="Icon only">
      <div class="flex flex-wrap items-center gap-2 p-4 bg-n-background">
        <Button
          v-for="size in ICON_SIZES"
          :key="size"
          :size="size"
          variant="secondary"
          aria-label="Edit"
        >
          <span class="i-woot-edit-pen size-4" />
        </Button>
      </div>
    </Variant>

    <Variant title="Disabled">
      <div class="flex flex-wrap items-center gap-2 p-4 bg-n-background">
        <Button
          v-for="variant in VARIANTS"
          :key="variant"
          :variant="variant"
          disabled
        >
          {{ variant }}
        </Button>
      </div>
    </Variant>
  </Story>
</template>
