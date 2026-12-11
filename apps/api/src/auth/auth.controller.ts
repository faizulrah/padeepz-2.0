
import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(
    @Body('name') name: string,
    @Body('email') email: string,
  ) {
    return this.authService.register(name, email);
  }

  @Post('login')
  login(@Body('email') email: string) {
    return this.authService.login(email);
  }

  @Get('test')
  test() {
    return {
      message: 'Padeepz 2.0 Auth API working!',
    };
  }
}
