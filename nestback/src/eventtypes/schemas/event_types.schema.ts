
import { Type } from '@nestjs/common';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
//import { User } from 'src/users/schemas/user.schema';
import { Types } from 'mongoose';


export type EventTypeDocument = HydratedDocument<EventType>;


@Schema({timestamps:true})
export class EventType {
    @Prop({required:true})
    title: string


    @Prop({required:true})
    duration: Number

    @Prop({required:true})
    gap: Number

    @Prop({type:Types.ObjectId, ref:'User', required:true})
    owner: Types.ObjectId;


    @Prop()
    location: string;


    @Prop({
        type:String,
        enum: ['one_to_one','group'],
        default:'one_to_one'
    })
    type: string;


    @Prop({
        type:String,
        enum:['public','private'],
        default:'public'
    })
    visibility: string;


    @Prop({required:false})
    start: Date;
    
    @Prop({required:false})
    end: Date;

    @Prop()
    description: String
}


export const EventTypeSchema = SchemaFactory.createForClass(EventType);