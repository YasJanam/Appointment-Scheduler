import { IsString, IsOptional, IsBoolean } from "class-validator";
import { Types} from 'mongoose'


export class QueryInvitationDto {

    @IsString()
    @IsOptional()
    event_type: string


    @IsString()
    @IsOptional()
    receiver: string

    @IsBoolean()
    @IsOptional()
    seen: boolean
}