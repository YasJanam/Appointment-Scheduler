import { IsOptional, IsDate, IsNumber, IsString, IsNotEmpty } from "class-validator";
//import { Type } from 'class-transformer'

export class QuerySlotDto {
   
    @IsString()
    @IsOptional()
    event_type?: string


    @IsOptional()
    //@Type(() => Date) 
    @IsString()
    start?: string

    @IsOptional()
    //@Type(() => Date) 
    @IsString()
    end?:string

}
