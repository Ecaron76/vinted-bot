import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { IngestionService } from './ingestion/ingestion.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const ingestion = app.get(IngestionService);
  await ingestion.poll(); // 👈 test direct

  await app.close(); // stop après test
}
bootstrap();
