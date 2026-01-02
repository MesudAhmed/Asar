import { api, useAPI } from '@@/services/baseApi'

export const useAdminRequests = () => {
    return useAsyncData('teams', () => api(`/government/teams/pending`, {}))
}
export const useApproveAdminRequest = (id: string | number) => {
  return useAPI({
    url: `/government/teams/${id}/approve`,
    type: 'POST',
    queryKey: 'teams',
    isLazy: true,
  })
}

export const useRejectAdminRequest = (id: string | number, reason: string) => {
  const form = new FormData()
  form.append('reason', reason)
  form.append('status', 'rejected')

  return useAPI({
    url: `/government/teams/${id}/reject`,
    type: 'POST',
    payload: form,
    queryKey: 'teams',
    isLazy: true,
  })
}
