import { IsNotEmpty, IsOptional, IsDate, IsEnum, IsNumber, IsString } from "class-validator";



export class  QueryEventtypeDto {

    @IsOptional()
    @IsString()
    user_id: string;

    @IsOptional()
    @IsString()
    type: string;

    @IsOptional()
    @IsString()
    visibility: string;

}