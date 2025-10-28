import { NestFactory } from '@nestjs/core';
import { BffUserServiceModule } from './bff-user-service.module';

async function bootstrap() {
  const app = await NestFactory.create(BffUserServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
