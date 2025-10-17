export interface AccountResponseDto {
  uuid: string;
  login: string;
  createdAt: Date;
}

export interface LoginResponseDto {
  token: string;
  user: AccountResponseDto;
}

export interface ErrorResponseDto {
  message: string;
}
