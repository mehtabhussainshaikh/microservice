import { Controller, Get } from '@nestjs/common';
import { ApiGatewayServiceService } from './api-gateway-service.service';

@Controller()
export class ApiGatewayServiceController {
  constructor(private readonly apiGatewayServiceService: ApiGatewayServiceService) {}

  @Get()
  getHello(): string {
    return this.apiGatewayServiceService.getHello();
  }
}
