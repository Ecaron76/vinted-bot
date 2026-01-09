import { Module } from '@nestjs/common';
import { ProductScoreService } from './product-score/product-score.service';
import { ListingScoreService } from './listing-score/listing-score.service';
import { ThresholdsService } from './thresholds/thresholds.service';

@Module({
  providers: [ProductScoreService, ListingScoreService, ThresholdsService]
})
export class ScoringModule {}
