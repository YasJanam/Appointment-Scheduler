
import {Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Types } from 'mongoose';



export type EventDocument = HydratedDocument<Event>;


@Schema({timestamps:true})
export class Event {
    @Prop()
    title:string

    @Prop({required:true})
    start: Date

    @Prop({required:true})
    end: Date

    @Prop({type:Types.ObjectId,ref:'User'})
    user: Types.ObjectId

    @Prop({type:Types.ObjectId,ref:'User'})
    manager: Types.ObjectId

    @Prop({type:Types.ObjectId,ref:'EventType'})
    event_type: Types.ObjectId

    @Prop({default:'#3788d8'})
    color: string

    @Prop({default:'#3788d8'})
    manager_color: string

    @Prop({default:'#3788d8'})
    user_color: string

    @Prop({type:String,enum:['one_to_one','group'],default:'one_to_one'})
    type: string

    @Prop({type:String,enum:['low','medium','high']})
    priority: string


    @Prop({type:String,
        enum:['pending','ongoing','completed','cancelled'],
        default:'pending'
    })
    status: string

    @Prop()
    description: string
}


export const EventSchema = SchemaFactory.createForClass(Event);