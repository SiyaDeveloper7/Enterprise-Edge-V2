import { Test, TestingModule } from '@nestjs/testing';
import { VotingDistrictService } from './voting-district.service';

describe('VotingDistrictService', () => {
  let service: VotingDistrictService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VotingDistrictService],
    }).compile();

    service = module.get<VotingDistrictService>(VotingDistrictService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
