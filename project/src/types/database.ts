export type Profile = {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
};

export type AuthUser = {
  id: string;
  email: string;
};
