import { Injectable } from '@nestjs/common';

@Injectable()
export class BffUserServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
