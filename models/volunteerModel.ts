export interface Volunteer {
  id: number;
  image: string | null;
  name: string;
  phone: string | null;
  email: string;
  nationality: string | null;
  specialization: string;
  total_points: number;
}

export interface VolunteersResponse {
  success: boolean;
  data: Volunteer[];
}
