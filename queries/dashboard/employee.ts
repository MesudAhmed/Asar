import { useAPI } from '@@/services/baseApi'
import type { EmployeeResponse } from '~/models/employeeModel'

export const useGetEmployees = () =>
  useAPI<EmployeeResponse>({
    url: '/teams/employees',
    type: 'GET',
    queryKey: 'team-employees',
  })

export const useCreateEmployee = (payload: FormData) =>
  useAPI({
    url: '/store/employee',
    payload,
    type: 'POST',
    queryKey: 'team-employees',
  })

export const useUpdateEmployee = (id: string, payload: FormData) =>
  useAPI({
    url: `/employees/${id}`,
    payload,
    type: 'PUT',
    queryKey: 'team-employees',
  })

export const useDeleteEmployee = (id: string) =>
  useAPI({
    url: `/employees/${id}`,
    type: 'DELETE',
    queryKey: 'team-employees',
  })
