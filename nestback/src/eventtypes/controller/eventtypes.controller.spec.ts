import { Test, TestingModule } from '@nestjs/testing';
import { EventtypesController } from './eventtypes.controller';
import { EventtypesService } from '../service/eventtypes.service';

describe('EventtypesController', () => {
  let controller: EventtypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventtypesController],
      providers: [EventtypesService],
    }).compile();

    controller = module.get<EventtypesController>(EventtypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
