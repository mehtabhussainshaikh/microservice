import { NestFactory } from '@nestjs/core';
import { ApiGatewayServiceModule } from './api-gateway-service.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayServiceModule);
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 API Gateway Service is running on port ${port}`);
}
bootstrap();
