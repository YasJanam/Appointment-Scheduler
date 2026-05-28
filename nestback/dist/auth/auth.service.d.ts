import { UserService } from "../users/users.service";
import { JwtService } from "@nestjs/jwt";
declare class LoginResponse {
    token: string;
    user_name: string;
    timezone: string;
    uid: string;
}
export declare class AuthService {
    private userService;
    private jwtService;
    constructor(userService: UserService, jwtService: JwtService);
    login(username: string, pass: string): Promise<LoginResponse>;
}
export {};
