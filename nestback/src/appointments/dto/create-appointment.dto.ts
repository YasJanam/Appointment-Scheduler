import { IsNotEmpty, IsDate, IsString, IsOptional, IsEnum, } from "class-validator";


export enum TypeEnum {
    ONE_TO_ONE= 'one_to_one',
    GROUP = 'group'
}

export enum PriorityEnum {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
}

export enum StatusEnum {
    PENDING = 'pending',
    ONGOING = 'ongoing',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled'
}

export class CreateAppointmentDto {
    @IsString()
    title:string

    @IsDate()
    start: Date

    @IsDate()
    end: Date

    @IsString()
    @IsOptional()
    user: string

    @IsString()
    @IsOptional()
    manager: string

    @IsString()
    @IsOptional()
    event_type: string

    @IsString()
    @IsOptional()
    color: string

    @IsString()
    @IsOptional()
    manager_color: string

    @IsString()
    @IsOptional()
    user_color: string

    @IsOptional()
    @IsEnum(TypeEnum)
    type: string

    @IsOptional()
    @IsEnum(PriorityEnum)
    priority: string


    @IsOptional()
    @IsEnum(StatusEnum)
    status: string

    @IsOptional()
    @IsString()
    description: string    
    
}
