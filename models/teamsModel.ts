export interface TeamMember {
  id: number;
  location: string;
  phone: string;
  email: string;
  team_name: string;
  created_at: string;
}

export interface TeamMembersResponse {
  success: boolean;
  data: TeamMember[];
}
