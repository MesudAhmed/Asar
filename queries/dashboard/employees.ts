import { useAPI } from '@@/services/baseApi'
import type { EmployeeModel } from '~/models/employeesModel'

export const useEmployees = (id: () => string) =>
  useAPI<EmployeeModel[]>({
    url: computed(() => `/government/teams/${id()}/employees`),
    type: 'GET',
    queryKey: 'team-employees',
  })
