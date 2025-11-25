import { Controller, Get } from '@nestjs/common';
import { LikeServiceService } from './like-service.service';

@Controller()
export class LikeServiceController {
  constructor(private readonly likeServiceService: LikeServiceService) {}

  @Get()
  getHello(): string {
    return this.likeServiceService.getHello();
  }
}
