import { IsString, IsOptional, IsNumber, Min, Max } from "class-validator";




export class QueryRuleDto {

    @IsOptional()
    @IsString()
    event_type: string

    /*@IsOptional()
    @IsString()
    timezone: string

    @IsString()
    @IsOptional()
    start: string

    @IsOptional()
    @IsNumber()
    duration : number

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(6)
    day_of_week: number*/

}