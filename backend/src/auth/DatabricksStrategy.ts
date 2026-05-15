// backend/src/auth/databricks.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom'; // Install: npm install passport-custom

@Injectable()
export class DatabricksStrategy extends PassportStrategy(Strategy, 'databricks') {
  constructor() {
    super();
  }

  async validate(req: any) {
    const email = req.headers['x-forwarded-email'];
    const token = req.headers['x-forwarded-access-token'];

    // In Local Dev, we use a mock
    if (process.env.NODE_ENV !== 'production') {
       return { 
         email: 'dev-vipul@example.com', 
         token: process.env.DATABRICKS_TOKEN 
       };
    }

    if (!email || !token) {
      throw new UnauthorizedException('Missing Databricks SSO Headers');
    }

    return { email, token };
  }
}