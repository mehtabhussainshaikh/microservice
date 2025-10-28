import { Test, TestingModule } from '@nestjs/testing';
import { BffUserServiceController } from './bff-user-service.controller';
import { BffUserServiceService } from './bff-user-service.service';

describe('BffUserServiceController', () => {
  let bffUserServiceController: BffUserServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [BffUserServiceController],
      providers: [BffUserServiceService],
    }).compile();

    bffUserServiceController = app.get<BffUserServiceController>(BffUserServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(bffUserServiceController.getHello()).toBe('Hello World!');
    });
  });
});
