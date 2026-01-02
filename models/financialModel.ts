export interface Donation {
  id: number
  amount: string
  type: string
  status: string
  payment_date: string
  benefactor_name: string
  benefactor_phone: string
}

export interface FinancialResponse {
  team_id: number
  total_amount: string
  payment: string
  donations: Donation[]
}
