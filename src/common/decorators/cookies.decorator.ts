import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

export const Cookies = createParamDecorator((data: any, ctx: ExecutionContext) => {
  const req: Request = ctx.switchToHttp().getRequest()

  if(typeof data !== "string")
    return req.cookies

  return data.length ? req.cookies[data] : req.cookies
})