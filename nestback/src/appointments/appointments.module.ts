import { Module, forwardRef } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { AppointmentsController } from './appointments.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Event, EventSchema } from './schemas/appointmets.schemas';

import { UsersModule } from 'src/users/users.module';
import { EventtypesModule } from 'src/eventtypes/eventtypes.module';

import { EventGateway } from './appointments.gateway';

@Module({
  imports: [
    MongooseModule.forFeature([{name:Event.name, schema:EventSchema}]),
    UsersModule,        
    //EventtypesModule,
    forwardRef(() => EventtypesModule), 
  ],
  controllers: [AppointmentsController],
  providers: [AppointmentsService,EventGateway],
  exports: [AppointmentsService,EventGateway],
})
export class AppointmentsModule {}
