import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { LinkModule } from './link/link.module';
import { ClickModule } from './click/click.module';

@Module({
  imports: [
    UserModule,
    AuthModule,
    LinkModule,
    ClickModule
  ]
})
export class ApiModule { }
