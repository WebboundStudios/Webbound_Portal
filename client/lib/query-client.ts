import { QueryClient } from '@tanstack/react-query'

/**
 * TanStack Query client configuration.
 * - staleTime: 60s — data is considered fresh for 1 minute
 * - gcTime: 5min — inactive cache entries are garbage collected after 5 minutes
 * - retry: 1 — retry failed requests once before showing error state
 * - refetchOnWindowFocus: false — avoid excessive Firestore reads on tab focus
 */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
  })
}
