import { Test, TestingModule } from '@nestjs/testing';
import { VotingDistrictController } from './voting-district.controller';
import { VotingDistrictService } from './voting-district.service';

describe('VotingDistrictController', () => {
  let controller: VotingDistrictController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VotingDistrictController],
      providers: [VotingDistrictService],
    }).compile();

    controller = module.get<VotingDistrictController>(VotingDistrictController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
