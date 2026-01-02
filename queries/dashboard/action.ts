import { useAPI } from '@@/services/baseApi'
import type { teamsActionsModel } from '~/models/teamsActionsModel'

export const useTeamAction = (id: () => string) =>
  useAPI<teamsActionsModel>({
    url: computed(() => `/teams/government/teams/${id()}`),
    type: 'GET',
    queryKey: 'team-action',
  })
