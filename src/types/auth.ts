export interface LoginRequest {
  country_code: string;
  local_phone: string;
  language: 'English' | 'Persian' | 'Arabic';
}

export interface LoginResponse {
  user: {
    id: number;
    phone_number: string;
    email: string | null;
    full_name: string | null;
    age: number | null;
    profile_image: string | null;
    status: string | null;
    language: string;
    creation_time: string;
    update_time: string;
  };
  is_new_user: boolean;
}

export interface VerifyRequest {
  country_code: string;
  local_phone: string;
  one_time_pass: string;
}

export interface VerifyResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface LogoutResponse {
  detail: string;
}
