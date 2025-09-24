import { IsNotEmpty, IsString, IsUrl } from "class-validator";

export class ShortRequest {
  @IsString()
  @IsNotEmpty()
  @IsUrl({
    protocols: ['http', 'https']
  })
  url: string
}
