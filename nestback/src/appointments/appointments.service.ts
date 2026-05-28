import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { QueryEventDto } from './dto/query-appointment.dto';
import { InjectModel } from '@nestjs/mongoose';
import { EventDocument } from './schemas/appointmets.schemas';
import { Model } from 'mongoose';
import { User } from 'src/users/schemas/user.schema';
import { UserService } from 'src/users/users.service';
import { EventtypesService } from 'src/eventtypes/service/eventtypes.service';
//import { start } from 'repl';
import { Event } from './schemas/appointmets.schemas';
import { EventGateway } from './appointments.gateway';

@Injectable()
export class AppointmentsService {

  constructor(@InjectModel(Event.name) private eventModel: Model<EventDocument>,
  private userService: UserService,
  private eventTypeService: EventtypesService,
  private eventGateway: EventGateway
  ) {}



  async create(createAppointmentDto: CreateAppointmentDto): Promise<Event> {
    if(createAppointmentDto.user){
      const user = await this.userService.findById(createAppointmentDto.user)
      if(!user){
        throw new NotFoundException('user not found')
      }
    }

    if(createAppointmentDto.manager){
      const manager = await this.userService.findById(createAppointmentDto.manager)
      if(!manager){
        throw new NotFoundException('manager not found')
      }
    }

    if(createAppointmentDto.event_type){
      const et = await this.eventTypeService.findById(createAppointmentDto.event_type)
      if(!et){
        throw new NotFoundException('Event-Type Not Found')
      }
    }

    
    const timeFilters = {event_type:createAppointmentDto.event_type,
      $or:[
        {start:{$gte:createAppointmentDto.start,$lte:createAppointmentDto.end}},
        {end:{$gte:createAppointmentDto.start,$lte:createAppointmentDto.end}},
        {$and:[
          {start:{$lte:createAppointmentDto.start}},
          {end:{$gte:createAppointmentDto.end}}
        ]}
      ]
    }

    const sample = await this.eventModel.findOne(timeFilters)

    if(sample){
      throw new ConflictException('این زمان قبلا اخذ شده است')
    }

    const created = new this.eventModel(createAppointmentDto);

    this.eventGateway.emitToRoom(`event_type_${String(created.event_type)}`,'create_event')

    //console.log('appointments service --> create-method')
    //console.log(createAppointmentDto);
    //console.log(created);
    return created.save();
  }



  async findAll(queryEventtypeDto:QueryEventDto,uid:string): Promise<Event[]> {
    let filters: any = {}
    let conditions : any[] = [];

    if(queryEventtypeDto.user_id){
      conditions.push({
        $or: [
          {user : queryEventtypeDto.user_id},
          {manager : queryEventtypeDto.user_id}
        ]
      })
    }

    if(queryEventtypeDto.start&&queryEventtypeDto.end){
      conditions.push({
        $or: [
          {start: {$gte:queryEventtypeDto.start,$lte:queryEventtypeDto.end}},
          {end: {$gte:queryEventtypeDto.start,$lte:queryEventtypeDto.end}},
          {$and: [{start:{$lte:queryEventtypeDto.start}},{end:{$gte:queryEventtypeDto.end}}]}
        ]
      })
    }

    if(conditions.length > 0){
      let newFil = {$and:conditions}
      filters = newFil
    }

    if(queryEventtypeDto.event_type)
      filters.event_type = queryEventtypeDto.event_type

    const events = await this.eventModel.find(filters)
      .populate('user')
      .populate('manager')
      .populate('event_type');

    let news : any = []
    let role = 'user'

    for(const event of events) {
      const colors = {
        user:event.user_color,
        manager:event.manager_color
      }

      if(event.manager&&event.manager._id.toString()===uid){
        role='manager'
      }

      let newEvent = event
      newEvent.color = colors[role]
      news.push(newEvent)
    }
    
    //console.log(`appointments service --> findAll By user_id:${queryEventtypeDto.user_id}  start:${queryEventtypeDto.start}  end:${queryEventtypeDto.end}`)
    //console.log(`events-count --> ${events.length}`)
    //console.log(events[0]);
    return news;
  }


  async findById(id: string) : Promise<Event | null>{
    const event = await this.eventModel.findById(id);
    return event;
  }

  

  async update(id: string, updateAppointmentDto: UpdateAppointmentDto,uid:string) : Promise<Event|null> {
    const event = await this.eventModel.findById(id)

    if(updateAppointmentDto.priority){
      let pri = updateAppointmentDto.priority
      let color = '';

      switch(pri){
        case 'high':
            color = 'red'
            break
        case 'medium':
            color = '#54e12ae9'
            break
        case 'low':
            color ='#faff00ff'
            break
      }

      if(event?.user?.toString() === uid){
        updateAppointmentDto.user_color = color
      }

      if(event?.manager?.toString() === uid) {
        updateAppointmentDto.manager_color = color
      }
    }
    const updated = await this.eventModel.findByIdAndUpdate(id,updateAppointmentDto,{new:true}).exec();
    if(!updated){
      throw new NotFoundException('Event Not Found');
    }

    return updated;
  }



  async remove(id: string):Promise<Event | null> {
    const deleted = await this.eventModel.findByIdAndDelete(id);

    if(!deleted){
      throw new NotFoundException('Event Not Found')
    }

    //console.log('appointments service --> delete')

    return deleted;
  }


  async deleteMany(updateAppointmentDto: UpdateAppointmentDto): Promise<Number>{
    const res = await this.eventModel.deleteMany(updateAppointmentDto)
    return res.deletedCount
  } 


  async insertMany(events:CreateAppointmentDto[]) {
    await this.eventModel.insertMany(events)
  }

}
