import { useAPI } from '@@/services/baseApi'
import type { ContractResponse } from '~/models/contractModel'

export const useGetContracts = () =>
  useAPI<ContractResponse>({
    url: '/teams/contracts',
    type: 'GET',
    queryKey: 'team-campaigns',
  })

export const useCreateContract = (payload: FormData) =>
  useAPI({
    url: '/teams/contracts',
    payload,
    type: 'POST',
    queryKey: 'team-campaigns',
  })

export const useUpdateContract = (id: string, payload: FormData) =>
  useAPI({
    url: `/teams/contracts/${id}`,
    payload,
    type: 'POST',
    queryKey: 'team-campaigns',
  })

export const useDeleteContract = (id: string) =>
  useAPI({
    url: `/teams/contracts/${id}`,
    type: 'DELETE',
    queryKey: 'team-campaigns',
  })
