import { IsEmail, IsString, Length } from "class-validator";

export class LoginRequest {
  @IsString()
  @IsEmail()
  email: string

  @IsString()
  @Length(8, 32)
  password: string
}

export class LoginResponse {
  accessToken: string
}