import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class RegisterRequest {
  @IsString()
  @IsNotEmpty()
  @Length(3, 40)
  name: string

  @IsString()
  @IsEmail()
  email: string

  @IsString()
  @Length(8, 32)
  password: string
}

export class RegisterResponse {
  id: string

  name: string

  email: string

  createdAt: Date

  updatedAt: Date
}