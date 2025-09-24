import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

export const UserAgent = createParamDecorator((data: any, ctx: ExecutionContext) => {
  const req: Request = ctx.switchToHttp().getRequest()
  return req.headers['user-agent'] ?? null
})