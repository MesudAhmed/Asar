import { useAPI } from '@@/services/baseApi'
import type { EmployeeLoginResponse } from '~/models/employeeAuthModel'

export const useEmployeeLogin = (payload: FormData) =>
  useAPI<EmployeeLoginResponse>({
    url: '/employee/login',
    payload,
    type: 'POST',
    queryKey: 'employee-login',
  })
