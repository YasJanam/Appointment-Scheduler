import { Module, forwardRef } from '@nestjs/common';
import { SlotService } from './service/slot.service';
import { SlotController } from './controller/slot.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Slot, SlotSchema } from './schemas/slot.schema';
import { VoterSchema, Voter } from './schemas/voter.schema';
import { VoterService } from './service/voter.service';
import { VoterController } from './controller/voter.controller';

import { UsersModule } from 'src/users/users.module';
import { EventtypesModule } from 'src/eventtypes/eventtypes.module';

//import { EventGateway } from 'src/appointments/appointments.gateway';
import { SlotGateway } from './service/slot.gateway';

@Module({
  imports:[
    MongooseModule.forFeature([{name:Slot.name,schema:SlotSchema}]),
    MongooseModule.forFeature([{name:Voter.name,schema:VoterSchema}]),

    UsersModule,
    //EventtypesModule,
    forwardRef(() => EventtypesModule)
    //EventGateway
    
  ],
  controllers: [
    SlotController,
    VoterController
  ],
  providers: [
    SlotService,
    VoterService,
    SlotGateway
  ],
  exports: [
    SlotService,
    VoterService,
    SlotGateway
  ],
})
export class SlotModule {}
