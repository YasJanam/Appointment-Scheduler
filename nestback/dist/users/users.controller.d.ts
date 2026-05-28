import { UserService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { UserGateway } from "./users.gateway";
export declare class UserController {
    private readonly userService;
    private gateway;
    constructor(userService: UserService, gateway: UserGateway);
    create(createUserDto: CreateUserDto): Promise<import("./schemas/user.schema").User>;
    change_timezone(updateUserDto: UpdateUserDto, requset: Request): Promise<import("./schemas/user.schema").User | null>;
    findAll(): Promise<import("./schemas/user.schema").User[]>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<import("./schemas/user.schema").User | null>;
    findById(id: string): Promise<import("./schemas/user.schema").User | null>;
    delete(id: string): Promise<boolean>;
}
