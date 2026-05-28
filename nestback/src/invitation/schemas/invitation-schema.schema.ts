
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { HydratedDocument } from 'mongoose';


export type InvitationDocument = HydratedDocument<Invitation>;


@Schema({timestamps:true})
export class Invitation {
    @Prop({default:false})
    seen: boolean

    @Prop({required:true,type:Types.ObjectId,ref:'User'})
    receiver: Types.ObjectId


    @Prop({required:true,type:Types.ObjectId,ref:'EventType'})
    event_type: Types.ObjectId
}


export const InvitationSchema =   SchemaFactory.createForClass(Invitation)