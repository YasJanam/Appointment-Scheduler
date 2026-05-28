import { IsOptional, IsDate, IsNumber, IsString, IsNotEmpty } from "class-validator";


export class QueryVoterDto {
   
    @IsString()
    @IsOptional()
    user: string


    @IsOptional()
    @IsString()
    slot: string

 

}
