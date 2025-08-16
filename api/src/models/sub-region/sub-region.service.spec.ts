import { Test, TestingModule } from '@nestjs/testing';
import { SubregionService } from './subregion.service';

describe('SubregionService', () => {
  let service: SubregionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SubregionService],
    }).compile();

    service = module.get<SubregionService>(SubregionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
