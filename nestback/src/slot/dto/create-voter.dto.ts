import { IsOptional, IsNotEmpty, IsString } from "class-validator";


export class CreateVoterDto {
    
    @IsString()
    @IsNotEmpty()
    slot: string

    @IsString()
    @IsNotEmpty()
    user: string

}