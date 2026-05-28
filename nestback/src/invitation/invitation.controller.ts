import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Query } from '@nestjs/common';
import { InvitationService } from './invitation.service';
import { CreateInvitationDto } from './dto/create-invitation.dto';
import { UpdateInvitationDto } from './dto/update-invitation.dto';
import { AuthGuard } from '@nestjs/passport';
import { QueryInvitationDto } from './dto/query-invitation.dto';
import { request } from 'http';

export class SendEventBody {
  user_ids : string[]
  event_type: string
}


@Controller('invitation')
export class InvitationController {
  constructor(private readonly invitationService: InvitationService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Body() createInvitationDto: CreateInvitationDto) {
    return this.invitationService.create(createInvitationDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async findAll(@Query() queryInvitation: QueryInvitationDto) {

    return this.invitationService.findAll(queryInvitation);
  }

  @Get('mine')
  @UseGuards(AuthGuard('jwt'))
  async findMine(@Query() queryInvitation: QueryInvitationDto,@Req() request: Request) {
    const uid = (request as any).user?.uid;
    return this.invitationService.findMyInvitationsWithMoreDetails(uid,queryInvitation);
  }


  @Get('unseen-count')
  @UseGuards(AuthGuard('jwt'))
  async unseen_count(@Req() request: Request) {
    const uid = (request as any).user?.uid;
    //console.log(req)
    /*const query = new QueryInvitationDto();
    query.receiver = uid;
    query.seen = false;*/
    const unseens = await this.invitationService.findUnseens(uid);
   
    /*console.log('invitation controler --> unseen count')
    console.log(unseens.length)
    //console.log(unseens)
    console.log(`uid --> ${uid}`)*/

    return {count:(unseens as any).length}
  }


  /*@Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(@Param('id') id: string) {
    return this.invitationService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  update(@Param('id') id: string, @Body() updateInvitationDto: UpdateInvitationDto) {
    return this.invitationService.update(+id, updateInvitationDto);
  }*/



  @Post('send')
  @UseGuards(AuthGuard('jwt'))
  async send_invits(@Body() body: SendEventBody) {
    return this.invitationService.send(body.event_type,body.user_ids);
  }

  @Patch('seen')
  @UseGuards(AuthGuard('jwt'))
  async seen(@Req() request: Request) {
    const uid = (request as any).user?.uid;
    return this.invitationService.seen(uid)
  }

  
  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async remove(@Param('id') id: string) {
    return this.invitationService.remove(id);
  }

}
