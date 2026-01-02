export interface Contract {
  id: number
  company_name: string
  content: string
  contract_date: string
  image: string | null
}

export interface ContractResponse {
  success: boolean
  data: Contract[]
}
