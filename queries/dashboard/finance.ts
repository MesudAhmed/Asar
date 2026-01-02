import { useAPI } from '@@/services/baseApi'
import type { financeModel } from '~/models/financeModel'

export const useFinance = (id: () => string) =>
  useAPI<financeModel>({
    url: computed(() => `/government/teams/${id()}/total-finance`),
    type: 'GET',
    queryKey: 'team-finance',
  })
