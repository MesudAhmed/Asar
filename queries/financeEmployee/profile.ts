import { useAPI } from '@@/services/baseApi'
import type { EmployeeProfile } from '~/models/employeeProfileModel'

export const useGetEmployeeProfile = () =>
  useAPI<{ success: boolean; data: EmployeeProfile }>({
    url: '/employee/profile',
    type: 'GET',
    queryKey: 'employee-profile',
  })

export const useUpdateEmployeeProfile = (payload: FormData) =>
  useAPI({
    url: '/employee/update',
    payload,
    type: 'PUT',
    queryKey: 'employee-profile',
  })
