import { Test, TestingModule } from '@nestjs/testing';
import { ProductScoreService } from './product-score.service';

describe('ProductScoreService', () => {
  let service: ProductScoreService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductScoreService],
    }).compile();

    service = module.get<ProductScoreService>(ProductScoreService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
