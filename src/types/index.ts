export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Link {
  id: string;
  title: string;
  url: string;
  clicks: number;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface PublicProfile {
  id: string;
  username: string;
  links: Omit<Link, 'clicks' | 'ownerId' | 'createdAt' | 'updatedAt'>[];
}

export interface LinkForm {
  title: string;
  url: string;
}