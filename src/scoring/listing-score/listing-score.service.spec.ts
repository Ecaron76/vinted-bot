import { Test, TestingModule } from '@nestjs/testing';
import { ListingScoreService } from './listing-score.service';

describe('ListingScoreService', () => {
  let service: ListingScoreService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListingScoreService],
    }).compile();

    service = module.get<ListingScoreService>(ListingScoreService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
