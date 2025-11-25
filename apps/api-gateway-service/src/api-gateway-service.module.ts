import { Module } from '@nestjs/common';
import { ApiGatewayServiceController } from './api-gateway-service.controller';
import { ApiGatewayServiceService } from './api-gateway-service.service';
import { HealthController } from './health.controller';

@Module({
  imports: [],
  controllers: [ApiGatewayServiceController, HealthController],
  providers: [ApiGatewayServiceService],
})
export class ApiGatewayServiceModule {}
