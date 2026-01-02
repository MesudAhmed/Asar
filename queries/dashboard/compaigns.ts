import { useAPI } from '@@/services/baseApi'
import type { teamCampaignsModel } from '~/models/campaignsModel'

export const usecompaigns = (id: () => string) =>
  useAPI<teamCampaignsModel>({
    url: computed(() => `/government/teams/${id()}/campaigns`),
    type: 'GET',
    queryKey: 'team-campaigns',
  })
