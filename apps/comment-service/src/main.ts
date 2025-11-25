import { NestFactory } from '@nestjs/core';
import { CommentServiceModule } from './comment-service.module';

async function bootstrap() {
  const app = await NestFactory.create(CommentServiceModule);
  const port = process.env.PORT || 7000;
  await app.listen(port);
  console.log(`🚀 Comment Service is running on port ${port}`);
}
bootstrap();
