import { IsString, IsNotEmpty, IsNumber, Max, Min, isMongoId, IsMongoId } from "class-validator";
import { Types } from "mongoose";


export class RuleCreateDto {

    @IsNotEmpty()
    @IsString()
    event_type: string


    @IsNotEmpty()
    @IsString()
    timezone: string

    @IsString()
    @IsNotEmpty()
    start: string

    @IsNotEmpty()
    @IsNumber()
    @Min(5)
    duration : number

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Max(6)
    day_of_week: number
}