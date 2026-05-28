import { Injectable, UnauthorizedException, NotFoundException } from "@nestjs/common";
import { UserService } from "src/users/users.service";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from 'bcryptjs';


class LoginResponse  {
     token: string
     user_name: string
     timezone:string
     uid:string
}

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService
    ) {}


    async login(username:string,pass:string): Promise<LoginResponse>{
        const user = await this.userService.findByUsername(username);
        if(!user){
            throw new NotFoundException('invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(pass,user.password);
        if(!isPasswordValid){
            throw new UnauthorizedException('Invalid password');
        }

        const userId = (user as any)._id;
        const payload = {sub: userId, username:user.username}
        
        const token = await this.jwtService.signAsync(payload);

        //const username = (user as any).username;
        const timezone = (user as any).timezone;
        //const user_name = (user as any).username;


        return { token: token, user_name: username, timezone:timezone, uid:userId}
    } 
}