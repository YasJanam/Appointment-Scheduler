import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateInvitationDto } from './dto/create-invitation.dto';
import { UpdateInvitationDto } from './dto/update-invitation.dto';
import { QueryInvitationDto } from './dto/query-invitation.dto';
import { Invitation, InvitationDocument } from './schemas/invitation-schema.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UserService } from 'src/users/users.service';
import { EventtypesService } from 'src/eventtypes/service/eventtypes.service';
import { InvitationGateway } from './invitation.gateway';


@Injectable()
export class InvitationService {

  constructor (@InjectModel(Invitation.name) private invitModel: Model<InvitationDocument>,
    private userService: UserService,
    private eventTypeService: EventtypesService,
    private appGateway: InvitationGateway
  ) {}

  async create(createInvitationDto: CreateInvitationDto) : Promise<Invitation> {
    //const et = await 
    const created = new this.invitModel(createInvitationDto)
    if(!created) {
      throw new BadRequestException('invalid data')
    }
    return created.save();
  }


  async findAll(queryInvitationDto: QueryInvitationDto): Promise<Invitation[]> {
    //const filter: any = {}

    //if(queryInvitationDto.receiver)
    //  filter.receiver = new Types.ObjectId(queryInvitationDto.receiver)

    //filter.receiver = false

    const invits = await this.invitModel.find(queryInvitationDto);
    return invits;
  }


  async findUnseens(uid:string) : Promise<Invitation[]> {
    const invits = await this.invitModel.find({receiver:uid,seen:false})
    return invits
  }

  async findMyInvitationsWithMoreDetails(uid: string,queryInvitationDto:QueryInvitationDto): Promise<Invitation[]> {
    queryInvitationDto.receiver = uid;
    const invits = await this.invitModel.find(queryInvitationDto)
                .populate('receiver').populate('event_type')
                .populate({
                  path: 'event_type',
                  populate: {
                    path: 'owner'
                  }
                }).sort({_id:-1}).exec()

    return invits;
  }

  /*async findOne(id: string)  {
    return `This action returns a #${id} invitation`;
  }

  async update(id: string, updateInvitationDto: UpdateInvitationDto) {
    return `This action updates a #${id} invitation`;
  }*/

  async remove(id: string) {
    const deleted = await this.invitModel.findByIdAndDelete(id);
    if(!deleted){
      throw new NotFoundException('invitation not found')
    }

    return deleted;
  }



  async send(event_type:string,user_ids:string[]): Promise<Invitation[]> {
    const validate_ids = await this.userService.checkUserIds(user_ids);
    if(!validate_ids){
      throw new BadRequestException('invalid data')
    }

    const et = await this.eventTypeService.findById(event_type)
    if(!et){
      throw new BadRequestException('invalid data')
    }


    
    const invites = user_ids.map(id => ({
      receiver:id,
      event_type:event_type,
      seen: false
    }))

    const created = await this.invitModel.insertMany(invites)

    user_ids.forEach(id => {
      this.appGateway.emitToRoom(`userId_${id}`,'send_invite')
    })

    console.log('invitation service --> send')
    console.log(created)

    return created as any

  }



  async seen(uid: string): Promise<Number> {
    const unseens = await this.invitModel.updateMany(
      {receiver:uid,seen:false},
      {$set:{seen:true}}
    );

    return unseens.modifiedCount
  }


  async deleteMany(dto:UpdateInvitationDto): Promise<Number> {
    const res = await this.invitModel.deleteMany(dto)
    return res.deletedCount
  }

}
