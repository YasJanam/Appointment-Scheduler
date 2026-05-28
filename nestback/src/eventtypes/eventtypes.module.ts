import { Module, forwardRef } from '@nestjs/common';
import { EventtypesService } from './service/eventtypes.service';
import { EventtypesController } from './controller/eventtypes.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EventType, EventTypeSchema } from './schemas/event_types.schema';
import { Rule, RuleSchema } from './schemas/rule.schema';
import { RuleController } from './controller/rules.controller';
import { RuleService } from './service/rules.service';

import { AppointmentsService } from 'src/appointments/appointments.service';
import { VoterService } from 'src/slot/service/voter.service';
import { SlotService } from 'src/slot/service/slot.service';

import { AppointmentsModule } from 'src/appointments/appointments.module';
import { SlotModule } from 'src/slot/slot.module';
import { InvitationModule } from 'src/invitation/invitation.module';


@Module({
  imports: [
    MongooseModule.forFeature([{name: EventType.name, schema: EventTypeSchema}]),
    MongooseModule.forFeature([{name:Rule.name, schema: RuleSchema}]),

    /*AppointmentsService,
    SlotService,
    VoterService*/
    forwardRef(() => AppointmentsModule), 
    forwardRef(() => SlotModule), 
    //InvitationModule,
    
  ],

  controllers: [
    EventtypesController,
    RuleController
  ],

  providers: [
    EventtypesService,
    RuleService
  ],

  exports: [
    EventtypesService,
    RuleService,
  ],
})
export class EventtypesModule {}
