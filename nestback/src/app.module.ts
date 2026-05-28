import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { MongooseModule } from '@nestjs/mongoose';
import { EventtypesModule } from './eventtypes/eventtypes.module';
import { AuthModule } from './auth/auth.module';
import { InvitationModule } from './invitation/invitation.module';
import { SlotModule } from './slot/slot.module';
import { CombinedMethodsModule } from './combined-methods/combined-methods.module';


@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nest-js-session-management'),
    UsersModule, 
    AppointmentsModule, EventtypesModule, AuthModule, InvitationModule, SlotModule, CombinedMethodsModule
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: []
})

export class AppModule {}
