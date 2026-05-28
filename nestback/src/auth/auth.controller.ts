import { Body, Controller, Post, HttpCode, HttpStatus} from '@nestjs/common';
import { AuthService } from './auth.service';

class LoginDto {
    username: string;
    password:string;
}



@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @HttpCode(HttpStatus.OK)
    @Post('login')
    login(@Body() loginDto: LoginDto){
        //console.log('login endpoint')
        return this.authService.login(loginDto.username,loginDto.password)
    }
}