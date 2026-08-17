import { computed } from 'vue';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import CannedResponseAPI from 'dashboard/api/cannedResponse';
import { useAccount } from 'dashboard/composables/useAccount';
import { useStore } from 'dashboard/composables/store';
import { queryKeys } from './keys';

/**
 * Fetches the canned responses for the current account.
 * @returns {import('@tanstack/vue-query').UseQueryReturnType}
 */
export function useCannedResponsesQuery() {
  const { accountId } = useAccount();

  return useQuery({
    queryKey: computed(() => queryKeys.cannedResponses.list(accountId.value)),
    queryFn: async () => {
      const { data } = await CannedResponseAPI.get({});
      return data;
    },
  });
}

/**
 * Invalidating the feature-wide key keeps every canned-response list in sync
 * after a write, regardless of the filters a given screen is using.
 *
 * The Vuex refresh alongside it is a transitional bridge: the reply-box
 * canned-response picker still reads from the `cannedResponse` Vuex module,
 * so a write made here would leave an already-mounted picker stale. Drop this
 * once that picker is migrated to `useCannedResponsesQuery` too.
 */
function useInvalidateCannedResponses() {
  const queryClient = useQueryClient();
  const { accountId } = useAccount();
  const store = useStore();

  return async () => {
    await queryClient.invalidateQueries({
      queryKey: queryKeys.cannedResponses.all(accountId.value),
    });
    await store.dispatch('getCannedResponse');
  };
}

export function useCreateCannedResponseMutation() {
  const invalidate = useInvalidateCannedResponses();

  return useMutation({
    mutationFn: async payload => {
      const { data } = await CannedResponseAPI.create(payload);
      return data;
    },
    onSuccess: invalidate,
  });
}

export function useUpdateCannedResponseMutation() {
  const invalidate = useInvalidateCannedResponses();

  return useMutation({
    mutationFn: async ({ id, ...payload }) => {
      const { data } = await CannedResponseAPI.update(id, payload);
      return data;
    },
    onSuccess: invalidate,
  });
}

export function useDeleteCannedResponseMutation() {
  const invalidate = useInvalidateCannedResponses();

  return useMutation({
    mutationFn: id => CannedResponseAPI.delete(id),
    onSuccess: invalidate,
  });
}
