import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { HydratedDocument } from 'mongoose';


export type SlotDocument = HydratedDocument<Slot>

@Schema({timestamps:true})
export class Slot {
    @Prop({default:1})
    choice_count: number

    @Prop({type:Types.ObjectId,ref:'EventType'})
    event_type: Types.ObjectId


    @Prop({required:true})
    start: Date

    @Prop({required:true})
    end:Date


    @Prop({required:false,default:'#3788d8'})
    color: string
}


export const SlotSchema = SchemaFactory.createForClass(Slot)