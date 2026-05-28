import { IsNotEmpty, IsOptional, IsDate, IsEnum, IsNumber, IsString } from "class-validator";
import { Types } from "mongoose";


export enum TypeEventType {
    ONE_TO_ONE = 'one_to_one',
    GROUP = 'group'
}

export enum VisibilityEventType {
    PUBLIC = 'public',
    PRIVATE = 'private',
}


export class CreateEventtypeDto {
    
    @IsNotEmpty()
    @IsString()
    title: string

    @IsNotEmpty()
    @IsNumber()
    duration: number

    @IsNotEmpty()
    @IsNumber()
    gap: number;
    
    /*@IsNotEmpty()
    @IsString()
    ownerId: string;*/

    @IsOptional()
    @IsString()
    location: string;

    @IsOptional()
    @IsEnum(TypeEventType)
    type: string;

    @IsOptional()
    @IsEnum(VisibilityEventType)
    visibility: string;

    
    @IsDate()
    @IsOptional()
    start: Date;

    @IsDate()
    @IsOptional()
    end: Date;

    @IsOptional()
    @IsString()
    description: string

}
