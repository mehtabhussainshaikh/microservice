import { Module } from '@nestjs/common';
import { PostServiceController } from './post-service.controller';
import { PostServiceService } from './post-service.service';
import { HealthController } from './health.controller';

@Module({
  imports: [],
  controllers: [PostServiceController, HealthController],
  providers: [PostServiceService],
})
export class PostServiceModule {}
