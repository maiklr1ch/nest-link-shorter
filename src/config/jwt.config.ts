import { ConfigService } from "@nestjs/config";
import { JwtModuleOptions } from "@nestjs/jwt";

export function getJwtConfig(config: ConfigService): JwtModuleOptions {
  return {
    secret: config.getOrThrow<string>("JWT_SECRET"),
    signOptions: {
      algorithm: "HS512"
    },
    verifyOptions: {
      algorithms: ["HS512"]
    }
  }
}