<script setup>
import { computed, h, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { picoSearch } from '@scmmishra/pico-search';
import {
  createColumnHelper,
  FlexRender,
  getCoreRowModel,
  getSortedRowModel,
  useVueTable,
} from '@tanstack/vue-table';
import { useAlert } from 'dashboard/composables';
import {
  useCannedResponsesQuery,
  useDeleteCannedResponseMutation,
} from 'dashboard/queries/cannedResponses';

import SettingsLayout from '../SettingsLayout.vue';
import BaseSettingsHeader from '../components/BaseSettingsHeader.vue';
import AddCanned from './AddCanned.vue';
import EditCanned from './EditCanned.vue';
import CannedResponseCell from './CannedResponseCell.vue';
import CannedResponseRowActions from './CannedResponseRowActions.vue';

import { Button } from 'dashboard/components-next/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
} from 'dashboard/components-next/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'dashboard/components-next/ui/dialog';

defineOptions({
  name: 'CannedResponseSettings',
});

const { t } = useI18n();

const { data, isPending } = useCannedResponsesQuery();
const deleteMutation = useDeleteCannedResponseMutation();

const searchQuery = ref('');
const sorting = ref([{ id: 'short_code', desc: false }]);

const showAddPopup = ref(false);
const showEditPopup = ref(false);
const showDeleteDialog = ref(false);
const activeResponse = ref({});

const records = computed(() => data.value ?? []);

const filteredRecords = computed(() => {
  const query = searchQuery.value.trim();
  if (!query) return records.value;
  return picoSearch(records.value, query, [
    { name: 'short_code', weight: 4 },
    'content',
  ]);
});

const openEditPopup = response => {
  activeResponse.value = response;
  showEditPopup.value = true;
};

const openDeleteDialog = response => {
  activeResponse.value = response;
  showDeleteDialog.value = true;
};

const deleteConfirmText = computed(
  () =>
    `${t('CANNED_MGMT.DELETE.CONFIRM.YES')} ${activeResponse.value.short_code}`
);

const deleteRejectText = computed(
  () =>
    `${t('CANNED_MGMT.DELETE.CONFIRM.NO')} ${activeResponse.value.short_code}`
);

const deleteMessage = computed(
  () =>
    `${t('CANNED_MGMT.DELETE.CONFIRM.MESSAGE')} ${activeResponse.value.short_code} ?`
);

const columnHelper = createColumnHelper();

const columns = computed(() => [
  columnHelper.accessor('short_code', {
    header: t('CANNED_MGMT.LIST.TABLE_HEADER.SHORT_CODE'),
    cell: ({ row }) =>
      h(CannedResponseCell, {
        shortCode: row.original.short_code,
        content: row.original.content,
      }),
  }),
  columnHelper.display({
    id: 'actions',
    header: t('CANNED_MGMT.LIST.TABLE_HEADER.ACTIONS'),
    cell: ({ row }) =>
      h(CannedResponseRowActions, {
        isDeleting:
          deleteMutation.isPending.value &&
          deleteMutation.variables.value === row.original.id,
        onEdit: () => openEditPopup(row.original),
        onDelete: () => openDeleteDialog(row.original),
      }),
  }),
]);

const table = useVueTable({
  get data() {
    return filteredRecords.value;
  },
  get columns() {
    return columns.value;
  },
  state: {
    get sorting() {
      return sorting.value;
    },
  },
  onSortingChange: updater => {
    sorting.value =
      typeof updater === 'function' ? updater(sorting.value) : updater;
  },
  // The header toggle is a two-state asc/desc switch, as it was before the
  // migration. Without this, TanStack cycles asc -> desc -> unsorted, which
  // drops the list back to API order while the header still shows a direction.
  enableSortingRemoval: false,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
});

const confirmDeletion = async () => {
  const { id } = activeResponse.value;
  showDeleteDialog.value = false;
  try {
    await deleteMutation.mutateAsync(id);
    useAlert(t('CANNED_MGMT.DELETE.API.SUCCESS_MESSAGE'));
  } catch (error) {
    useAlert(error?.message || t('CANNED_MGMT.DELETE.API.ERROR_MESSAGE'));
  }
  activeResponse.value = {};
};
</script>

<template>
  <SettingsLayout
    :is-loading="isPending"
    :loading-message="$t('CANNED_MGMT.LOADING')"
    :no-records-found="!records.length"
    :no-records-message="$t('CANNED_MGMT.LIST.404')"
  >
    <template #header>
      <BaseSettingsHeader
        v-model:search-query="searchQuery"
        :title="$t('CANNED_MGMT.HEADER')"
        :description="$t('CANNED_MGMT.DESCRIPTION')"
        :link-text="$t('CANNED_MGMT.LEARN_MORE')"
        :search-placeholder="$t('CANNED_MGMT.SEARCH_PLACEHOLDER')"
        feature-name="canned_responses"
      >
        <template v-if="records.length" #count>
          <span class="text-body-main text-n-slate-11">
            {{ $t('CANNED_MGMT.COUNT', { n: records.length }) }}
          </span>
        </template>
        <template #actions>
          <Button size="sm" @click="showAddPopup = true">
            {{ $t('CANNED_MGMT.HEADER_BTN_TXT') }}
          </Button>
        </template>
      </BaseSettingsHeader>
    </template>

    <template #body>
      <Table>
        <TableHeader>
          <TableRow
            v-for="headerGroup in table.getHeaderGroups()"
            :key="headerGroup.id"
          >
            <TableHead
              v-for="header in headerGroup.headers"
              :key="header.id"
              :class="header.column.id === 'actions' ? 'w-24 text-end' : ''"
            >
              <button
                v-if="header.column.getCanSort()"
                class="flex items-center gap-2 p-0 cursor-pointer"
                @click="header.column.toggleSorting()"
              >
                <FlexRender
                  :render="header.column.columnDef.header"
                  :props="header.getContext()"
                />
                <span
                  class="size-5 flex-shrink-0 text-n-slate-11"
                  :class="
                    header.column.getIsSorted() === 'desc'
                      ? 'i-woot-sort-descending'
                      : 'i-woot-sort-ascending'
                  "
                />
              </button>
              <FlexRender
                v-else
                :render="header.column.columnDef.header"
                :props="header.getContext()"
              />
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <TableRow v-for="row in table.getRowModel().rows" :key="row.id">
            <TableCell
              v-for="cell in row.getVisibleCells()"
              :key="cell.id"
              :class="cell.column.id === 'actions' ? 'w-24' : 'max-w-0'"
            >
              <FlexRender
                :render="cell.column.columnDef.cell"
                :props="cell.getContext()"
              />
            </TableCell>
          </TableRow>

          <TableEmpty
            v-if="!table.getRowModel().rows.length"
            :colspan="columns.length"
          >
            {{ $t('CANNED_MGMT.NO_RESULTS') }}
          </TableEmpty>
        </TableBody>
      </Table>
    </template>

    <woot-modal
      v-model:show="showAddPopup"
      :on-close="() => (showAddPopup = false)"
    >
      <AddCanned :on-close="() => (showAddPopup = false)" />
    </woot-modal>

    <woot-modal
      v-model:show="showEditPopup"
      :on-close="() => (showEditPopup = false)"
    >
      <EditCanned
        v-if="showEditPopup"
        :id="activeResponse.id"
        :edshort-code="activeResponse.short_code"
        :edcontent="activeResponse.content"
        :on-close="() => (showEditPopup = false)"
      />
    </woot-modal>

    <Dialog v-model:open="showDeleteDialog">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {{ $t('CANNED_MGMT.DELETE.CONFIRM.TITLE') }}
          </DialogTitle>
          <DialogDescription>
            {{ deleteMessage }}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="faded" @click="showDeleteDialog = false">
            {{ deleteRejectText }}
          </Button>
          <Button variant="destructive" @click="confirmDeletion">
            {{ deleteConfirmText }}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </SettingsLayout>
</template>
