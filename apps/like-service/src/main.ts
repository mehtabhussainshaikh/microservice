import { NestFactory } from '@nestjs/core';
import { LikeServiceModule } from './like-service.module';

async function bootstrap() {
  const app = await NestFactory.create(LikeServiceModule);
  const port = process.env.PORT || 8000;
  await app.listen(port);
  console.log(`🚀 Like Service is running on port ${port}`);
}
bootstrap();
