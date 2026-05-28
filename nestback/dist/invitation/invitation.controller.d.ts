import { InvitationService } from './invitation.service';
import { CreateInvitationDto } from './dto/create-invitation.dto';
import { QueryInvitationDto } from './dto/query-invitation.dto';
export declare class SendEventBody {
    user_ids: string[];
    event_type: string;
}
export declare class InvitationController {
    private readonly invitationService;
    constructor(invitationService: InvitationService);
    create(createInvitationDto: CreateInvitationDto): Promise<import("./schemas/invitation-schema.schema").Invitation>;
    findAll(queryInvitation: QueryInvitationDto): Promise<import("./schemas/invitation-schema.schema").Invitation[]>;
    findMine(queryInvitation: QueryInvitationDto, request: Request): Promise<import("./schemas/invitation-schema.schema").Invitation[]>;
    unseen_count(request: Request): Promise<{
        count: any;
    }>;
    send_invits(body: SendEventBody): Promise<import("./schemas/invitation-schema.schema").Invitation[]>;
    seen(request: Request): Promise<Number>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/invitation-schema.schema").Invitation, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/invitation-schema.schema").Invitation & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/invitation-schema.schema").Invitation, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/invitation-schema.schema").Invitation & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
}
