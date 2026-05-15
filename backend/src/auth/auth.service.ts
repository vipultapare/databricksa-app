import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  // In a Databricks-native app, authentication is handled by the Databricks Gateway.
  // This service can now focus on user synchronization or additional profile metadata if needed.
}
