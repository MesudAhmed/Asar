import { api } from '@@/services/baseApi'

export const useAdminAcceptedTeam = () => {
    return useAsyncData('teams', () => api(`/government/teams`, {}))
}
