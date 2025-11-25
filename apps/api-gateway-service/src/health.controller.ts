import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get('health')
  health() {
    return {
      status: 'ok',
      service: 'api-gateway-service',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
