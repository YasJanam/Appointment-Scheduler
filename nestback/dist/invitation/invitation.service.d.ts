import { CreateInvitationDto } from './dto/create-invitation.dto';
import { UpdateInvitationDto } from './dto/update-invitation.dto';
import { QueryInvitationDto } from './dto/query-invitation.dto';
import { Invitation, InvitationDocument } from './schemas/invitation-schema.schema';
import { Model, Types } from 'mongoose';
import { UserService } from "../users/users.service";
import { EventtypesService } from "../eventtypes/service/eventtypes.service";
import { InvitationGateway } from './invitation.gateway';
export declare class InvitationService {
    private invitModel;
    private userService;
    private eventTypeService;
    private appGateway;
    constructor(invitModel: Model<InvitationDocument>, userService: UserService, eventTypeService: EventtypesService, appGateway: InvitationGateway);
    create(createInvitationDto: CreateInvitationDto): Promise<Invitation>;
    findAll(queryInvitationDto: QueryInvitationDto): Promise<Invitation[]>;
    findUnseens(uid: string): Promise<Invitation[]>;
    findMyInvitationsWithMoreDetails(uid: string, queryInvitationDto: QueryInvitationDto): Promise<Invitation[]>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Invitation, {}, import("mongoose").DefaultSchemaOptions> & Invitation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Invitation, {}, import("mongoose").DefaultSchemaOptions> & Invitation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    send(event_type: string, user_ids: string[]): Promise<Invitation[]>;
    seen(uid: string): Promise<Number>;
    deleteMany(dto: UpdateInvitationDto): Promise<Number>;
}
