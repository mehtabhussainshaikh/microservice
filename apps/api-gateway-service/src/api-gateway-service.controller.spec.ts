import { Test, TestingModule } from '@nestjs/testing';
import { ApiGatewayServiceController } from './api-gateway-service.controller';
import { ApiGatewayServiceService } from './api-gateway-service.service';

describe('ApiGatewayServiceController', () => {
  let apiGatewayServiceController: ApiGatewayServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ApiGatewayServiceController],
      providers: [ApiGatewayServiceService],
    }).compile();

    apiGatewayServiceController = app.get<ApiGatewayServiceController>(ApiGatewayServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(apiGatewayServiceController.getHello()).toBe('Hello World!');
    });
  });
});
