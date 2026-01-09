import { Module } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { VintedClient } from './vinted.client';

@Module({
  providers: [IngestionService, VintedClient],
  exports: [IngestionService],
})
export class IngestionModule {}
