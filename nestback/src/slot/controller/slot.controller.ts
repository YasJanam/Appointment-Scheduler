import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { SlotService } from '../service/slot.service';
import { CreateSlotDto } from '../dto/create-slot.dto';
import { UpdateSlotDto } from '../dto/update-slot.dto';
import { QuerySlotDto } from '../dto/query-slot.dto';
import { AuthGuard } from '@nestjs/passport';
import { request } from 'http';
import { VoterService } from '../service/voter.service';


@Controller('slots')
export class SlotController {
  constructor(
    private readonly slotService: SlotService,
    private readonly voterService: VoterService
  ) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Body() createSlotDto: CreateSlotDto) {
    return this.slotService.create(createSlotDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async findAll(@Query() query: QuerySlotDto) {
    return this.slotService.findAll(query);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async findById(@Param('id') id: string) {
    return this.slotService.findById(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  async update(@Param('id') id: string, @Body() updateSlotDto: UpdateSlotDto) {
    return this.slotService.update(id, updateSlotDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async remove(@Param('id') id: string) {
    return this.slotService.remove(id);
  }


  @Post(':id/vote')
  @UseGuards(AuthGuard('jwt'))
  async vote_slot(@Param('id') id: string, @Req() request: Request){
    const uid = (request as any).user?.uid
    return this.slotService.vote_slot(uid,id)
  }

  @Get(':id/has-voted')
  @UseGuards(AuthGuard('jwt'))
  async has_vote_slot(@Param('id') id: string, @Req() request: Request){
    const uid = (request as any).user?.uid
    return this.slotService.has_vote_slot(uid,id)
  }


  @Patch(':id/revoke')
  @UseGuards(AuthGuard('jwt'))
  async revoke(@Param('id') id: string, @Req() request: Request){
    const uid = (request as any).user?.uid

    console.log('slot controller --> revoke')

    return this.slotService.revoke(uid,id)
  }


}
