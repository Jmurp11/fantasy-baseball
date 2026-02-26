import { Controller, Get, Query, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';

@Controller('yahoo')
export class YahooController {
  constructor(private config: ConfigService) {}

  @Get('auth')
  authorize(@Res() res: any) {
    const clientId = this.config.get('YAHOO_CLIENT_ID');
    const redirectUri =
      this.config.get('YAHOO_REDIRECT_URI') ||
      'http://localhost:3000/api/yahoo/callback';
    const authUrl = `https://api.login.yahoo.com/oauth2/request_auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code`;
    (res as Response).redirect(authUrl);
  }

  @Get('callback')
  async callback(@Query('code') code: string) {
    // TODO: Exchange authorization code for access_token and refresh_token
    // Store tokens securely (e.g., in the database or encrypted session)
    // For now, return the code to confirm the flow works
    return { message: 'OAuth callback received', code };
  }
}
