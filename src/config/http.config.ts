import { HttpModuleOptions } from "@nestjs/axios";
import { ConfigService } from "@nestjs/config";

export const getHttpConfig = (config: ConfigService): HttpModuleOptions => ({
  maxRedirects: config.getOrThrow<number>("HTTP_MAX_REDIRECTS"),
  timeout: config.getOrThrow<number>("HTTP_TIMEOUT"),
  global: true
})