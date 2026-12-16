import { queryOptions } from '@tanstack/react-query';
import type { HealthResponse } from '@booking/shared';
import { api } from './api';

// Define queries once with queryOptions() so both components (useQuery)
// and route loaders (queryClient.ensureQueryData) can share them.
export const healthQuery = queryOptions({
  queryKey: ['health'],
  queryFn: () => api<HealthResponse>('/health'),
  refetchInterval: 5_000,
});
