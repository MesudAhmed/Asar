export interface LoginData {
  success: boolean;
  message: string;
  data: {
    government: {
      id: number;
      name: string;
      email: string;
      role: string;
      created_at: string;
      updated_at: string;
    };
    token: string;
  };
}
