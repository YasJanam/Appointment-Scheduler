import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { QueryEventDto } from './dto/query-appointment.dto';
import { AuthGuard } from '@nestjs/passport';
import { request } from 'http';

@Controller('events')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Body() createAppointmentDto: CreateAppointmentDto) {
    return this.appointmentsService.create(createAppointmentDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async findAll(@Query() queryEventDto: QueryEventDto,@Req() request:Request) {
    let uid = (request as any).user?.uid
    return this.appointmentsService.findAll(queryEventDto,uid);
  }

  @Get('mine')
  @UseGuards(AuthGuard('jwt'))
  async findMine(@Query() queryEventDto: QueryEventDto, @Req() request:Request) {
    /*const newQueryDto = new QueryEventDto();
    const body = {
      ...queryEventDto,
      user_id:(request as any).user?.uid,
    }

    Object.assign(newQueryDto,body);*/
    let uid = (request as any).user?.uid
    queryEventDto.user_id = uid
    return this.appointmentsService.findAll(queryEventDto,uid)
  }


  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async findById(@Param('id') id: string) {
    return this.appointmentsService.findById(id);
  }


  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  async update(@Param('id') id: string, @Body() updateAppointmentDto: UpdateAppointmentDto,
    @Req() request:Request
  ) {
    let uid = (request as any).user?.uid
    return this.appointmentsService.update(id, updateAppointmentDto,uid);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async remove(@Param('id') id: string) {
    return this.appointmentsService.remove(id);
  }
}
