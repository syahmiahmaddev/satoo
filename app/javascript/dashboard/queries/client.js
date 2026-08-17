import { QueryClient } from '@tanstack/vue-query';

/**
 * Chatwoot already pushes live updates over ActionCable, so the defaults here
 * are deliberately conservative: no refetch-on-focus storms, a short stale
 * window to de-duplicate the bursts of fetches that happen while navigating
 * between settings screens, and a single retry so a genuine API failure
 * surfaces quickly instead of hanging the UI.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const vueQueryPluginOptions = { queryClient };
