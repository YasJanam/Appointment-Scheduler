import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { VoterService } from '../service/voter.service';
import { CreateVoterDto } from '../dto/create-voter.dto';
import { UpdateVoterDto } from '../dto/update-voter.dto';
import { AuthGuard } from '@nestjs/passport';


@Controller('voters')
export class VoterController {
    constructor(private readonly voterService: VoterService) {}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    async create(@Body() dto: CreateVoterDto) {
        return this.voterService.create(dto)
    }


    

}