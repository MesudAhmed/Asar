export interface CampaignModel {
  id: number
  name: string
  location: string
  status: string
  date: string
  category: string
  cost: number
}

export interface teamCampaignsModel {
  success: boolean
  data: {
    ongoing_campaigns: CampaignModel[]
    completed_campaigns: CampaignModel[]
  }
}
