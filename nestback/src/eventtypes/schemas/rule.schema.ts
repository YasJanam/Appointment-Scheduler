import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {Types } from 'mongoose';
import { HydratedDocument } from 'mongoose';


export type RuleDocument = HydratedDocument<Rule>

@Schema({timestamps:true})
export class Rule {

    @Prop({required:true})
    timezone: string

    @Prop({required:true})
    start: String

    @Prop({required:true, type:Types.ObjectId,ref:'EventType'})
    event_type: Types.ObjectId

    @Prop({required:true,default:60})
    duration: number

    @Prop({required:true,default:1})
    day_of_week: number

}

export const RuleSchema = SchemaFactory.createForClass(Rule)