import { Test, TestingModule } from '@nestjs/testing';
import { CombinedMethodsController } from './combined-methods.controller';
import { CombinedMethodsService } from './combined-methods.service';

describe('CombinedMethodsController', () => {
  let controller: CombinedMethodsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CombinedMethodsController],
      providers: [CombinedMethodsService],
    }).compile();

    controller = module.get<CombinedMethodsController>(CombinedMethodsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
