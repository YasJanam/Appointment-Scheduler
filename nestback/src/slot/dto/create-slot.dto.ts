import { IsOptional, IsDate, IsNumber, IsString, IsNotEmpty } from "class-validator";


export class CreateSlotDto {
    @IsNumber()
    @IsOptional()
    choice_count: number

    @IsString()
    @IsNotEmpty()
    event_type: string


    @IsNotEmpty()
    @IsDate()
    start: Date

    @IsNotEmpty()
    @IsDate()
    end:Date


    @IsString()
    @IsOptional()
    color: string
    
}
