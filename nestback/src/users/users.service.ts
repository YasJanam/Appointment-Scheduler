import { Injectable, NotFoundException, ConflictException} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from "./dto/create-user.dto";
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from "./dto/update-user.dto";


@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}



    async create(createUserDto: CreateUserDto): Promise<User> {
        const hashedPassword = await bcrypt.hash(createUserDto.password,10);

        const anotherUser = await this.userModel.findOne({username:createUserDto.username})
        if(anotherUser){
            throw new ConflictException('username already exists')
        }

        const createdUser = new this.userModel({
            ...createUserDto,
            password:hashedPassword
        })

        return createdUser.save()
    }


    async update(id:string,updateUserDto: UpdateUserDto) : Promise<User | null> {
        let body = updateUserDto;
        
        if(updateUserDto.password){
            body.password = await bcrypt.hashedPassword(updateUserDto.password,10);
        }

        if(updateUserDto.username){
            const anotherUser = await this.userModel.findOne({username:updateUserDto.username});
            if(anotherUser){
                throw new ConflictException('username already exsits')
            }
        }

        const updatedUser = await this.userModel.findByIdAndUpdate(id,body,{ returnDocument: 'after' });
        console.log('users service --> update')
        console.log(updateUserDto)
        console.log(updatedUser)
        console.log(`userId : ${id}`)
        if(!updatedUser){
            throw new NotFoundException(`user by id=${id} not found`);
        }

        return updatedUser
    
    }



    async findAll(): Promise<User[]> {
        return this.userModel.find().exec();
    }


    async findById(id:string): Promise<User | null> {
        const user = await this.userModel.findById(id).exec()
        return user
    }

    async findByUsername(username:string): Promise<User | null> {
        return this.userModel.findOne({username:username}).exec()
    }

    async delete(id:string): Promise<boolean> {
        const deletedUser = await this.userModel.findByIdAndDelete(id).exec()
        
        if(!deletedUser){
            return false
        }
        return true
    }


    async checkUserIds(user_ids: string[]): Promise<boolean> {
        const users = await this.userModel.find({_id:{$in:user_ids}});
        if(users.length!==user_ids.length){
            return false
        }

        return true
    }



}