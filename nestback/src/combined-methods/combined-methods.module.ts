import { Module } from '@nestjs/common';
import { CombinedMethodsService } from './combined-methods.service';
import { CombinedMethodsController } from './combined-methods.controller';

import { SlotModule } from 'src/slot/slot.module';
import { EventtypesModule } from 'src/eventtypes/eventtypes.module';
import { AppointmentsModule } from 'src/appointments/appointments.module';
import { InvitationModule } from 'src/invitation/invitation.module';

@Module({
  imports: [
      /*AppointmentsService,
      SlotService,
      VoterService*/
      AppointmentsModule,
      EventtypesModule,
      SlotModule,
      InvitationModule
      
    ],
  controllers: [CombinedMethodsController],
  providers: [CombinedMethodsService],
})
export class CombinedMethodsModule {}
