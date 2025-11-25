import { Module } from '@nestjs/common';
import { CommentServiceController } from './comment-service.controller';
import { CommentServiceService } from './comment-service.service';
import { HealthController } from './health.controller';

@Module({
  imports: [],
  controllers: [CommentServiceController, HealthController],
  providers: [CommentServiceService],
})
export class CommentServiceModule {}
