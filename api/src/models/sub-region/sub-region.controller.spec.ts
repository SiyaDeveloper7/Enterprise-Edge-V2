import { Test, TestingModule } from '@nestjs/testing';
import { SubregionController } from './subregion.controller';
import { SubregionService } from './subregion.service';

describe('SubregionController', () => {
  let controller: SubregionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SubregionController],
      providers: [SubregionService],
    }).compile();

    controller = module.get<SubregionController>(SubregionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
