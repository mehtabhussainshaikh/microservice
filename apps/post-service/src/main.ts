import { NestFactory } from '@nestjs/core';
import { PostServiceModule } from './post-service.module';

async function bootstrap() {
  const app = await NestFactory.create(PostServiceModule);
  const port = process.env.PORT || 6000;
  await app.listen(port);
  console.log(`🚀 Post Service is running on port ${port}`);
}
bootstrap();
