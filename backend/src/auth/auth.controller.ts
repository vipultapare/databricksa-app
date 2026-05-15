import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { DatabricksAuthGuard } from './databricks-auth.guard';

@Controller('auth')
export class AuthController {
  
  // Notice: No @Post('login') anymore! 
  // Databricks handles the login page via SSO.

  @UseGuards(DatabricksAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    // req.user contains the { email, token } from Databricks SSO headers
    return req.user;
  }
}
