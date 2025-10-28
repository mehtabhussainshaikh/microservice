import { Controller, Get } from '@nestjs/common';
import { BffUserServiceService } from './bff-user-service.service';

@Controller()
export class BffUserServiceController {
  constructor(private readonly bffUserServiceService: BffUserServiceService) {}

  @Get()
  getHello(): string {
    return this.bffUserServiceService.getHello();
  }
}
