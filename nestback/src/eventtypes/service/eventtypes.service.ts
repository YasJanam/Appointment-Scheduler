import { BadRequestException, Injectable, NotFoundException, forwardRef, Inject } from '@nestjs/common';
import { CreateEventtypeDto } from '../dto/create-eventtype.dto';
import { UpdateEventtypeDto } from '../dto/update-eventtype.dto';
import { QueryEventtypeDto } from '../dto/query-eventtype.dto';
import { UserService } from 'src/users/users.service';
import { EventType, EventTypeDocument } from '../schemas/event_types.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SlotService } from 'src/slot/service/slot.service';
import { AppointmentsService } from 'src/appointments/appointments.service';
import { VoterService } from 'src/slot/service/voter.service';
import { ModuleRef } from '@nestjs/core';
import { InvitationService } from 'src/invitation/invitation.service';



@Injectable()
export class EventtypesService {
  constructor(@InjectModel(EventType.name) private eventTypeModel: Model<EventTypeDocument>,
  ){}


  /*async onModuleInit() {
    this.eventService = this.moduleRef.get(AppointmentsService, {strict:false});

  }*/


  async create(createEventtypeDto: CreateEventtypeDto,uid:string): Promise<EventType> {
      /*const owner = await this.userService.findById(createEventtypeDto.ownerId);
      if(!owner){
        throw new NotFoundException('user not found');
      }*/

      const event_type = new this.eventTypeModel({
        ...createEventtypeDto,
        owner:uid
      });

      /*console.log('event-type service --> create')
      console.log(createEventtypeDto)
      console.log(event_type)*/

      return event_type.save()
  }



  async findAll(queryEventtypeDto:QueryEventtypeDto): Promise<EventType[]> {
    let filters : any = {}

    if(queryEventtypeDto.user_id){
      /*let newFilters = {
        ...filters,
        owner:queryEventtypeDto.user_id
      }
      filters = newFilters*/
      filters.owner = queryEventtypeDto.user_id
    }

    if(queryEventtypeDto.visibility){
      /*let newFilters = {
        ...filters,
        visibility:queryEventtypeDto.visibility
      }
      filters = newFilters*/
      filters.visibility = queryEventtypeDto.visibility
    }

    if(queryEventtypeDto.type){
      /*let newFilters = {
        ...filters,
        type:queryEventtypeDto.type
      }
      filters = newFilters*/
      filters.type = queryEventtypeDto.type
    }

    const allFind = await this.eventTypeModel.find(filters).exec();

    /*console.log('event-types service --> findAll')
    console.log(allFind.length)*/
    return allFind;
  }



  async findById(id: string): Promise<EventType | null> {
    const type = await this.eventTypeModel.findById(id).exec();
    return type;
  }



  async update(id: string, updateEventtypeDto: UpdateEventtypeDto): Promise<EventType | null> {
    const updated = await this.eventTypeModel.findByIdAndUpdate(id,updateEventtypeDto,{new:true}).exec();
    if(!updated){
      throw new NotFoundException('event-type not found')
    }
    return updated;
  }

  async remove(id: string): Promise<boolean> {
    
    const deleted = await this.eventTypeModel.findByIdAndDelete(id).exec();
    if(!deleted){
      return false
    }
    return true;
  }


  async toggle_visibility(id: string): Promise<EventType |  null> {
    const updated = await this.eventTypeModel.findById(id) as EventTypeDocument
    if(!updated){
      throw new NotFoundException('Event-Type not found')
    }
    
    if(updated.visibility==='public'){
      updated.visibility = 'private';
    }else {
      updated.visibility = 'public';
    }

    await updated.save()

    return updated;
    }

  

  
  /*async setTime(id: string): Promise<EventType | null> {
    const type = await this.eventTypeModel.findById(id)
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
    const slotIds = (slots as any).map(s => s._id)

    let voters = await this.voterService.findBySlotIds(slotIds)
    let users = voters.map(v => v.user.toString())

    users = [...new Set(users)]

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

  await this.eventTypeModel.updateOne({_id:id},{start:best.start,end:best.end})

  return type
  }*/

  //async updateOne()

  async findByIdAndUpdate(id:string,dto:UpdateEventtypeDto):Promise<EventType|null> {
    const type = await this.eventTypeModel.findByIdAndUpdate(id,dto,{new:true})
    if(!type)
      throw new NotFoundException('Event-Type not found')

    return type
  }
  }

