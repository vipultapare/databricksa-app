// backend/src/auth/sso.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SsoMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // The "x-forwarded-access-token" is the actual OBO token
    const token = req.headers['x-forwarded-access-token'];
    const email = req.headers['x-forwarded-email'];

    if (process.env.NODE_ENV !== 'production') {
      req['user'] = { 
        email: 'dev-vipul@example.com', 
        token: process.env.MY_DATABRICKS_PAT 
      };
    } else {
      req['user'] = { email, token };
    }
    
    next();
  }
}