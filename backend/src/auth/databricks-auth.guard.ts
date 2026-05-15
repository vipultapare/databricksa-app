import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class DatabricksAuthGuard extends AuthGuard('databricks') {}
