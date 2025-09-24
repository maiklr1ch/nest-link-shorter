import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

export const User = createParamDecorator((data: any, ctx: ExecutionContext) => {
  const req: Request = ctx.switchToHttp().getRequest()

  if(typeof data !== "string")
    return req.user

  return data.length ? req.user[data] : req.user
})