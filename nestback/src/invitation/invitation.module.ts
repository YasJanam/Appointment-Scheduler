import { Module } from '@nestjs/common';
import { InvitationService } from './invitation.service';
import { InvitationController } from './invitation.controller';
import {MongooseModule } from '@nestjs/mongoose'
import { Invitation, InvitationSchema } from './schemas/invitation-schema.schema';

import { UsersModule } from 'src/users/users.module';
import { EventtypesModule } from 'src/eventtypes/eventtypes.module';

import { InvitationGateway } from './invitation.gateway';

@Module({
  imports:[
    MongooseModule.forFeature([{name:Invitation.name,schema:InvitationSchema}]),
    UsersModule,
    EventtypesModule,
   
  ],
  controllers: [InvitationController],
  providers: [InvitationService,InvitationGateway],
  exports: [InvitationService,InvitationGateway],
})
export class InvitationModule {}
