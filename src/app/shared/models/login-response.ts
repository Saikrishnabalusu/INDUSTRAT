export interface LoginResponse {
  message: string;
  tokens: Tokens;
  userDetails: UserDetails;
}

export interface Tokens {
  access: Access;
  refresh: Access;
}

export interface Access {
  token: string;
  expires: string;
}

export interface UserDetails {
  userId: number;
  username: string;
  password: string;
  firmNumber: string;
  firmName: string;
  userStatus: string;
  role: string;
  orderId: number;
  createdAt: string;
  updatedAt: string;
}
