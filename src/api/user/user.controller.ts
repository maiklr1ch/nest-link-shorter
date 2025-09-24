import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { Auth } from 'src/common/decorators/auth.decorator';
import { User } from 'src/common/decorators/user.decorator';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Auth()
  @Get('me')
  async me(@User("id") id: string) {
    return await this.userService.me(id)
  }
}
