import { Module } from '@nestjs/common';
import { IngestionModule } from './ingestion/ingestion.module';
import { ProductsModule } from './products/products.module';
import { MatchingModule } from './matching/matching.module';
import { ScoringModule } from './scoring/scoring.module';
import { DecisionsModule } from './decisions/decisions.module';
import { NotificationsModule } from './notifications/notifications.module';
import { LogsModule } from './logs/logs.module';
import { SchedulerModule } from './scheduler/scheduler.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    IngestionModule,
    ProductsModule,
    MatchingModule,
    ScoringModule,
    DecisionsModule,
    NotificationsModule,
    LogsModule,
    SchedulerModule,
  ],
})
export class AppModule {}

