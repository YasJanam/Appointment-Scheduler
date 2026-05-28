import { Test, TestingModule } from '@nestjs/testing';
import { CombinedMethodsService } from './combined-methods.service';

describe('CombinedMethodsService', () => {
  let service: CombinedMethodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CombinedMethodsService],
    }).compile();

    service = module.get<CombinedMethodsService>(CombinedMethodsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
