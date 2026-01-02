export type EmployeeRole = 'finance_employee' | 'warehouse_manager'

export interface EmployeeLoginPayload {
  email: string
  password: string
}

export interface EmployeeLoginResponse {
  message: string
  Employee: {
    id: number
    full_name: string
    email: string
    position: string
  }
  token: string
}
