import { IsOptional, IsString, IsDate } from "class-validator";



export class QueryEventDto {

    @IsOptional()
    @IsString()
    user_id?: string

    @IsOptional()
    @IsString()
    event_type?: string

    @IsOptional()
    @IsString()
    start?: string

    @IsOptional()
    @IsString()
    end?: string

   
    

}