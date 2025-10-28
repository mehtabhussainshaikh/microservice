import { Module } from '@nestjs/common';
import { BffUserServiceController } from './bff-user-service.controller';
import { BffUserServiceService } from './bff-user-service.service';

@Module({
  imports: [],
  controllers: [BffUserServiceController],
  providers: [BffUserServiceService],
})
export class BffUserServiceModule {}
