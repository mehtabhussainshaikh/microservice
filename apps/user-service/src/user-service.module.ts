import { Module } from '@nestjs/common';
import { UserServiceController } from './user-service.controller';
import { UserServiceService } from './user-service.service';
import { HealthController } from './health.controller';

@Module({
  imports: [],
  controllers: [UserServiceController, HealthController],
  providers: [UserServiceService],
})
export class UserServiceModule {}
