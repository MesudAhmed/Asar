import { api, useAPI } from '@@/services/baseApi'

export const useTeamDetails = (id: string | number) =>
  useAPI({
    url: `/government/teams/${id}`,
    type: 'GET',
    queryKey: 'team-details',
  })

export const useTeamCampaigns = (id: string | number) =>
  useAPI({
    url: `/government/teams/${id}/campaigns`,
    type: 'GET',
    queryKey: 'team-campaigns',
  })

export const useTeamEmployees = (id: string | number) =>
  useAPI({
    url: `/government/teams/${id}/employees`,
    type: 'GET',
    queryKey: 'team-employees',
  })
