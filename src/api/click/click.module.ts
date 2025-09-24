import { Module } from '@nestjs/common';
import { ClickService } from './click.service';
import { LinkModule } from '../link/link.module';

@Module({
  exports: [ClickService],
  imports: [LinkModule],
  providers: [ClickService],
})
export class ClickModule {}
