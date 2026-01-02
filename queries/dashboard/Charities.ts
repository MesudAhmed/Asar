import { api } from '@@/services/baseApi'

export const useCharities = () => {
    return useAsyncData('charities', () => api(`/government/charities`, {}))
}
