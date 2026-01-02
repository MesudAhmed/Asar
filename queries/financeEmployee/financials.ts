import { useAPI } from '@@/services/baseApi'
import type { FinancialResponse, Donation } from '~/models/financialModel'

export const useGetFinancials = () =>
  useAPI<FinancialResponse>({
    url: '/financials',
    type: 'GET',
    queryKey: 'financials',
  })

export const useCreateDonation = (payload: FormData) =>
  useAPI({
    url: '/financials',
    payload,
    type: 'POST',
    queryKey: 'financials',
  })

export const useGetDonation = (id: number) =>
  useAPI<Donation>({
    url: `/getDonations/${id}`,
    type: 'GET',
    queryKey: 'financials',
  })

export const useUpdateDonation = (id: number, payload: FormData) =>
  useAPI({
    url: `/financials/${id}`,
    payload,
    type: 'PUT',
    queryKey: 'financials',
  })

export const useDeleteDonation = (id: number) =>
  useAPI({
    url: `/financials/${id}`,
    type: 'DELETE',
    queryKey: 'financials',
  })

export const useUpdateDonationStatus = (id: number, payload: FormData) =>
  useAPI({
    url: `/update/StutasDonations/${id}`,
    payload,
    type: 'POST',
    queryKey: 'financials',
  })
