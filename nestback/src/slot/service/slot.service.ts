import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSlotDto } from '../dto/create-slot.dto';
import { UpdateSlotDto } from '../dto/update-slot.dto';
import { QuerySlotDto } from '../dto/query-slot.dto';
import { Slot, SlotDocument } from '../schemas/slot.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventtypesService } from 'src/eventtypes/service/eventtypes.service';
import { VoterService } from './voter.service';
import { Voter } from '../schemas/voter.schema';
import { CreateVoterDto } from '../dto/create-voter.dto';

//import { EventGateway } from 'src/appointments/appointments.gateway';
import { SlotGateway } from './slot.gateway';
/*
export class HasVoteResponse {
  found: boolean
  data: Voter | null
}
*/


@Injectable()
export class SlotService {

  constructor(@InjectModel(Slot.name) private slotModel: Model<SlotDocument>,
      private eventTypeService: EventtypesService,
      private voterService: VoterService,
      private slotGateway : SlotGateway
  ) {}

  async create(createSlotDto: CreateSlotDto) :Promise<Slot> {
    const et = await this.eventTypeService.findById(createSlotDto.event_type)
    if(!et){
      throw new NotFoundException('EventType not found')
    }
    const slot = new this.slotModel(createSlotDto)
    const saved = await slot.save();
    //console.log
    const createVoterDto = new CreateVoterDto()
    createVoterDto.user = String(et.owner)
    createVoterDto.slot = String((saved as any)._id)
    const voter = await this.voterService.create(createVoterDto)

    console.log('slot service --> create slot')
    //console.log('voter : ')
    //console.log(voter)

    this.slotGateway.emitToRoom(`event_type_${saved.event_type.toString()}`,'create_slot')
    return saved;
  }


  async findAll(querySlotDto:QuerySlotDto): Promise<Slot[]> {
    let filters: any = {}

    if(querySlotDto.event_type){
      filters.event_type = querySlotDto.event_type
    }

    if(querySlotDto.start&&querySlotDto.end){
      filters.$or = [
          {start: {$gte:querySlotDto.start,$lte:querySlotDto.end}},
          {end: { $gte: querySlotDto.start, $lte: querySlotDto.end } },
          {$and: [{ start: {$lte: querySlotDto.start }}, {end: {$gte: querySlotDto.end } }]}
        ]
    }

    const slots = await this.slotModel.find(filters).sort({choice_count:-1})

    return slots;
  }



  async findById(id: string): Promise<Slot | null> {
    const slot = await this.slotModel.findById(id);
    if(!slot){
      throw new NotFoundException('Slot Not Found')
    } 

    return slot;
  }


  async update(id: string, updateSlotDto: UpdateSlotDto): Promise<Slot |null> {
    if(updateSlotDto.event_type){
      const et = this.eventTypeService.findById(updateSlotDto.event_type)
      if(!et){
        throw new BadRequestException('invalid event-type')
      }
    }

    const updated = await this.slotModel.findByIdAndUpdate(id,updateSlotDto,{new: true})
    if(!updated){
      throw new NotFoundException('Slot Not Found')
    }

    return updated;
  }


  async remove(id: string): Promise<Slot | null> {
    const deleted = await this.slotModel.findByIdAndDelete(id).exec()
    if(!deleted){
      throw new NotFoundException('slot not found')
    }

    return deleted;
  }




  async vote_slot(uid: string, slotId:string): Promise<Voter | null> {
    const slot = await this.slotModel.findById(slotId);
    if(!slot) {
      throw new NotFoundException('Slot Not Found')
    }

    const voter = await this.voterService.findOne({user:uid,slot:slotId})
    if(voter) {
      throw new ConflictException(' شما قبلا این زمان را انتخاب کرده اید ')
    }

    const newVoter = await this.voterService.create({user:uid,slot:slotId})

    console.log('slot service --> vote')
    console.log(newVoter)

    await this.slotModel.findOneAndUpdate(
      {_id:slotId},
      {$inc:{choice_count:1}}
    )

    this.slotGateway.emitToRoom(`event_type_${slot.event_type.toString()}`,'change_slot')

    return newVoter
  }



  async has_vote_slot(uid: string, slotId:string): Promise<boolean> {
    const slot = await this.slotModel.findById(slotId)
    if(!slot) {
      throw new NotFoundException('slot not found')
    }

    const voter = await this.voterService.findOne({user:uid,slot:slotId})
    
    console.log('slot service --> has_vote')
    console.log(`${voter}`)
    
    if(voter){
      return true
      //{found:true,data:voter}
    }

    

    return false
    // {found:false,data:null}
  }





  async revoke(uid:string, slotId:string) : Promise<Slot | null> {
   const slot = await this.slotModel.findById(slotId)
   if(!slotId) {
    throw new NotFoundException('slot not found')
   }

   console.log(slotId)

   const delCount = await this.voterService.deleteMany({user:uid,slot:slotId})
   console.log(delCount);
   if(delCount===0) {
    throw new NotFoundException('No votes found to delete')
   }

   await this.slotModel.updateOne(
    {_id:slotId},
    {$inc: { choice_count: -1}}
   )

   if(slot)
      this.slotGateway.emitToRoom(`event_type_${slot.event_type.toString()}`,'change_slot')

   console.log('slot service --> revoke')
   console.log(slot)
   
   /*(slot as any).choice_count -= 1
   await slot?.save()*/

   return slot
  }


  async findBest(eventTypeId: string): Promise<Slot | null> {
    const slot = await this.slotModel.findOne({event_type:eventTypeId}).sort({choice_count:-1})
    return slot
  }



}
