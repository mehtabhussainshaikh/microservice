import { Injectable } from '@nestjs/common';

@Injectable()
export class ApiGatewayServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
