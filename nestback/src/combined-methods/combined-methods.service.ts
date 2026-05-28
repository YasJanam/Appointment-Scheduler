import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

import { VoterService } from 'src/slot/service/voter.service';
import { SlotService } from 'src/slot/service/slot.service';
import { AppointmentsService } from 'src/appointments/appointments.service';
import { EventtypesService } from 'src/eventtypes/service/eventtypes.service';
import { EventType } from 'src/eventtypes/schemas/event_types.schema';
import { InvitationService } from 'src/invitation/invitation.service';
import { StatusEnum, TypeEnum } from 'src/appointments/dto/create-appointment.dto';

@Injectable()
export class CombinedMethodsService {
  constructor(
    private voterService: VoterService,
    private slotService: SlotService,
    private eventService: AppointmentsService,
    private eventTypeService: EventtypesService,
    private invitService: InvitationService,

  ) {}


  async setGroupEventTypeTime(id: string): Promise<EventType|null> {
    const type = await this.eventTypeService.findById(id)
    if(!type) {
      throw new NotFoundException('EventType Not Found')
    }

    const hasTime = (type.start&&type.end)? true : false

    const best = await this.slotService.findBest(id)
    if(!best) {
      throw new BadRequestException('vote a slot')
    }

    if(hasTime) {
      await this.eventService.deleteMany({event_type:id,status:'pending'})
    }

    
    let slots = await this.slotService.findAll({event_type:id})
    const slotIds = (slots as any).map(s => s._id.toString())

    let voters = await this.voterService.findBySlotIds(slotIds)
    let users = voters.map(v => v.user.toString())

    users = [...new Set(users)]

    console.log('slots')
    console.log(slotIds)

    console.log('voters')
    console.log(voters)
    
    console.log('users')
    console.log(users)

    let ownerId = String(type.owner)
    users = users.filter(u => u!==ownerId)

    let eventsNew: any[] = []

    eventsNew = users.map(user => ({
      user:user,
      event_type:id,
      title:type.title,
      description:type.description,
      start:best.start,
      end:best.end,
      type:'group'
    }))

    eventsNew.push({
      manager:ownerId ,
      event_type:id,
      title:type.title,
      description:type.description,
      start:best.start,
      end:best.end,
      type:'group'
    })


  await this.eventService.insertMany(eventsNew)

  let body = {
    start:best.start,
    end: best.end
  }

  const newtype = await this.eventTypeService.findByIdAndUpdate(id,body);
  return newtype
}


async deleteEventType(id:string): Promise<EventType|null> {
  const num = await this.invitService.deleteMany({event_type:id})
  const num2 = await this.eventService.deleteMany({event_type:id,status:{$in:[StatusEnum.PENDING.toString(),StatusEnum.ONGOING.toString()]} as any})
  const type: any = await this.eventTypeService.remove(id)
  return type
}

}
