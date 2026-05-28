
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Types } from 'mongoose';



export type VoterDocument = HydratedDocument<Voter>

@Schema({timestamps:true})
export class Voter {
    @Prop({required:true, type:Types.ObjectId, ref:'Slot'})
    slot: Types.ObjectId

    @Prop({required:true, type:Types.ObjectId, ref:'User'})
    user: Types.ObjectId

}


export const VoterSchema = SchemaFactory.createForClass(Voter)