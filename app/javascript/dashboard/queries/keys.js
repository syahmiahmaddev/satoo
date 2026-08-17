/**
 * Central registry of query keys.
 *
 * Keys are namespaced by account so that switching accounts never serves a
 * cached list from the previous one. Keep every key for a feature under a
 * single factory, so a mutation can invalidate a whole feature with the `all`
 * key or a single entity with the narrower one.
 */
export const queryKeys = {
  cannedResponses: {
    all: accountId => ['accounts', accountId, 'canned-responses'],
    list: (accountId, filters = {}) => [
      'accounts',
      accountId,
      'canned-responses',
      'list',
      filters,
    ],
  },
};
