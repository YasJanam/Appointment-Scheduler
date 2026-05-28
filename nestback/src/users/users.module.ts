import { Module } from '@nestjs/common';
import { UserService } from './users.service';
import { UserController } from './users.controller';
import { User, UserSchema } from './schemas/user.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { UserGateway } from './users.gateway';


@Module({
  imports: [
    MongooseModule.forFeature([{name:User.name, schema: UserSchema}])
  ],
  controllers: [UserController],
  providers: [UserService,UserGateway],
  exports: [UserService,UserGateway],
})
export class UsersModule {}
