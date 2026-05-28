import { Test, TestingModule } from '@nestjs/testing';
import { EventtypesService } from './eventtypes.service';

describe('EventtypesService', () => {
  let service: EventtypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EventtypesService],
    }).compile();

    service = module.get<EventtypesService>(EventtypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
