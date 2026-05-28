//import { from } from "rxjs";
import {IsEmail, IsNotEmpty, MinLength, IsOptional, IsString } from 'class-validator';
import { Exclude } from "class-transformer";

export class CreateUserDto {

    @IsNotEmpty()
    @IsString()
    username: string;

    @IsNotEmpty()
    @Exclude()
    @IsString()
    password: string;

    @IsOptional()
    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    first_name: string;
    
    @IsOptional()
    @IsString()
    last_name: string;

    @IsOptional()
    @IsString()
    timezone: string
}
