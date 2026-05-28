import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CombinedMethodsService } from './combined-methods.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('combined-methods')
export class CombinedMethodsController {
  constructor(private readonly combinedMethodsService: CombinedMethodsService) {}

  @Post(':id/set-time')
  @UseGuards(AuthGuard('jwt'))
  async set_eventtype_time(@Param('id') id: string) {
    return this.combinedMethodsService.setGroupEventTypeTime(id);
  }


  @Delete(':id/delete-event-type')
  @UseGuards(AuthGuard('jwt'))
  async delete_event_type(@Param('id') id:string) {
    return this.combinedMethodsService.deleteEventType(id)
  }
  
}
