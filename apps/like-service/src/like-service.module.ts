import { Module } from '@nestjs/common';
import { LikeServiceController } from './like-service.controller';
import { LikeServiceService } from './like-service.service';
import { HealthController } from './health.controller';

@Module({
  imports: [],
  controllers: [LikeServiceController, HealthController],
  providers: [LikeServiceService],
})
export class LikeServiceModule {}
