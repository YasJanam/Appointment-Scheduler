import { Controller, Get, Post, Body, Patch, Param,
   Delete, UseGuards, Req, 
   UnauthorizedException,
   Query} from '@nestjs/common';
import { EventtypesService } from '../service/eventtypes.service';
import { CreateEventtypeDto } from '../dto/create-eventtype.dto';
import { UpdateEventtypeDto } from '../dto/update-eventtype.dto';
import { AuthGuard } from '@nestjs/passport';
import { QueryEventtypeDto } from '../dto/query-eventtype.dto';


@Controller('event-types')
export class EventtypesController {
  constructor(private readonly eventtypesService: EventtypesService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Body() createEventtypeDto: CreateEventtypeDto,@Req() req:Request) {
    const uid = (req as any).user?.uid;

    if(!uid){
      throw new UnauthorizedException('User not authentication');
    }
    
    return this.eventtypesService.create(createEventtypeDto,uid);
  }


  @Get()
  @UseGuards(AuthGuard('jwt'))
  async findAll(@Query() queryEventtypeDto: QueryEventtypeDto) {
    return this.eventtypesService.findAll(queryEventtypeDto);
  }


  @Get('mine')
  @UseGuards(AuthGuard('jwt'))
  async findMine(
    @Req() req:Request,
    @Query() queryEventtypeDto: QueryEventtypeDto
  ) {
    const myId = (req as any).user?.uid;
    queryEventtypeDto.user_id = myId
    //console.log('event-type controller --> findMine')
    
    return this.eventtypesService.findAll(queryEventtypeDto);
  }


  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async findById(@Param('id') id: string) {  // @Query() queryEventtypeDto: QueryEventtypeDto
    return this.eventtypesService.findById(id);
  }


  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  async update(@Param('id') id: string, @Body() updateEventtypeDto: UpdateEventtypeDto) {
    return this.eventtypesService.update(id, updateEventtypeDto);
  }


  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async remove(@Param('id') id: string) {
    return this.eventtypesService.remove(id);
  }


  @Patch(':id/change-visibility')
  @UseGuards(AuthGuard('jwt'))
  async change_visisbility(@Param('id') id:string) {
    return this.eventtypesService.toggle_visibility(id)
  }
  
}
