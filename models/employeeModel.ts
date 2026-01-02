export interface EmployeeModel {
  id: number
  full_name: string
  email: string
  phone: string
}

export interface Specialization {
  id: number
  name: string
  created_at: string
  updated_at: string
}

export interface Employee {
  id: number
  full_name: string
  email: string
  national_number: string
  position: string
  phone: string
  address: string
  date_accession: string
  image: string | null
  team_id: number
  specialization_id: number
  created_at: string
  updated_at: string
  specialization?: Specialization
}

export interface EmployeeResponse {
  success: boolean
  data: Employee[]
}
