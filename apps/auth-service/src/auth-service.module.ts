import { Module } from '@nestjs/common';
import { AuthServiceController } from './auth-service.controller';
import { AuthServiceService } from './auth-service.service';
import { HealthController } from './health.controller';

@Module({
  imports: [],
  controllers: [AuthServiceController, HealthController],
  providers: [AuthServiceService],
})
export class AuthServiceModule {}
