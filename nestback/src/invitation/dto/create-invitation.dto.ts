import { IsOptional, IsNotEmpty, IsString, IsBoolean } from "class-validator";



export class CreateInvitationDto {

    @IsBoolean()
    @IsOptional()
    seen: boolean

    @IsString()
    @IsNotEmpty()
    receiver:string

    @IsString()
    @IsNotEmpty()
    event_type: string

}
