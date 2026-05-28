import { BadRequestException, Injectable, NotFoundException, forwardRef } from '@nestjs/common';
import { CreateVoterDto } from '../dto/create-voter.dto';
import { UpdateVoterDto } from '../dto/update-voter.dto';
import { Voter, VoterDocument } from '../schemas/voter.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SlotService } from './slot.service';
import { UserService } from 'src/users/users.service';
import { QueryVoterDto } from '../dto/query-voter.dto';
import { Inject } from '@nestjs/common';


/*
export class FindOneDto {
    user: string
    slot: string
}
*/

@Injectable()
export class VoterService {
    constructor(
        @InjectModel(Voter.name) private voterModel:Model<VoterDocument>,
        //private slotService: SlotService,
        @Inject(forwardRef(() => SlotService)) private slotService: SlotService,
        private userService: UserService
    ) {}


    async create(dto: CreateVoterDto): Promise<Voter> {
        const slot = await this.slotService.findById(dto.slot)
        if(!slot) {
            throw new BadRequestException('Invalid Data')
        }

        const user = await this.userService.findById(dto.user)
        if(!user) {
            throw new BadRequestException('Invalid Data')
        }

        const newVoter = new this.voterModel(dto)
        
        return newVoter.save()
    }


    async findById(id: string) : Promise<Voter | null> {
        const voter = await this.voterModel.findById(id)
        if(!voter){
            throw new NotFoundException('Voter Not Found')
        }
        
        return voter
    }

    async update(id:string,dto:UpdateVoterDto): Promise<Voter | null> {
        if(dto.slot){
            const slot = await this.slotService.findById(dto.slot)
            if(!slot){
                throw new BadRequestException('Invalid Data')
            }
        }

        if(dto.user){
            const user = await this.userService.findById(dto.user)
            if(!user){
                throw new BadRequestException('Invalid Data')
            }
        }

        const updated = this.voterModel.findByIdAndUpdate(id,dto,{new:true})
        if(!updated){
            throw new NotFoundException('Voter Not Found')
        }

        return updated
    }


    async findOne(dto:QueryVoterDto): Promise<Voter|null> {
        const voter = await this.voterModel.findOne(dto)
        return voter
    }


    async deleteMany(dto:QueryVoterDto): Promise<Number> {
        const res = await this.voterModel.deleteMany(dto)
        return res.deletedCount
    }


    async findBySlotIds(ids:string[]): Promise<Voter[]> {
        const voters = await this.voterModel.find({slot: {$in:ids}})
        return voters
    }
}