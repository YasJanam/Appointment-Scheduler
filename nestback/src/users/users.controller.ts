import { Controller, Get, Post, Patch, Delete, Body, Param,UseGuards, Req, BadRequestException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { UserService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { UserGateway } from "./users.gateway";


@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService,
        private gateway: UserGateway
    ) {}


    @Post()
    async create(@Body() createUserDto: CreateUserDto) {
        return this.userService.create(createUserDto);
    }

    @Post('change-timezone')
    @UseGuards(AuthGuard('jwt'))
    async change_timezone(@Body() updateUserDto:UpdateUserDto,@Req() requset:Request){
        const uid = (requset as any).user?.uid;
        if(!updateUserDto.timezone) {
            throw new BadRequestException('timezone is require')
        }

        console.log('users controllers --> change-timezone')
        console.log(updateUserDto)
        const newDto = new UpdateUserDto();
        newDto.timezone = updateUserDto.timezone

        this.gateway.emitToRoom(`userId_${uid}`,'change_timezone',{
            timezone:updateUserDto.timezone
        })

        return this.userService.update(uid,newDto)
    }


    @Get()
    @UseGuards(AuthGuard('jwt'))
    async findAll() {
        return this.userService.findAll();
    }
    

    @Patch(':id')
    @UseGuards(AuthGuard('jwt'))
    async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto){
        return this.userService.update(id,updateUserDto);
    }

    @Get(':id')
    @UseGuards(AuthGuard('jwt'))
    async findById(@Param('id') id:string) {
        return this.userService.findById(id)
    }

    @Delete(':id')
    async delete(@Param() id:string){
        return this.userService.delete(id);
    }


}