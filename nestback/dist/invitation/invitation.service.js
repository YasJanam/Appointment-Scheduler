"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvitationService = void 0;
const common_1 = require("@nestjs/common");
const invitation_schema_schema_1 = require("./schemas/invitation-schema.schema");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const users_service_1 = require("../users/users.service");
const eventtypes_service_1 = require("../eventtypes/service/eventtypes.service");
const invitation_gateway_1 = require("./invitation.gateway");
let InvitationService = class InvitationService {
    invitModel;
    userService;
    eventTypeService;
    appGateway;
    constructor(invitModel, userService, eventTypeService, appGateway) {
        this.invitModel = invitModel;
        this.userService = userService;
        this.eventTypeService = eventTypeService;
        this.appGateway = appGateway;
    }
    async create(createInvitationDto) {
        const created = new this.invitModel(createInvitationDto);
        if (!created) {
            throw new common_1.BadRequestException('invalid data');
        }
        return created.save();
    }
    async findAll(queryInvitationDto) {
        const invits = await this.invitModel.find(queryInvitationDto);
        return invits;
    }
    async findUnseens(uid) {
        const invits = await this.invitModel.find({ receiver: uid, seen: false });
        return invits;
    }
    async findMyInvitationsWithMoreDetails(uid, queryInvitationDto) {
        queryInvitationDto.receiver = uid;
        const invits = await this.invitModel.find(queryInvitationDto)
            .populate('receiver').populate('event_type')
            .populate({
            path: 'event_type',
            populate: {
                path: 'owner'
            }
        }).sort({ _id: -1 }).exec();
        return invits;
    }
    async remove(id) {
        const deleted = await this.invitModel.findByIdAndDelete(id);
        if (!deleted) {
            throw new common_1.NotFoundException('invitation not found');
        }
        return deleted;
    }
    async send(event_type, user_ids) {
        const validate_ids = await this.userService.checkUserIds(user_ids);
        if (!validate_ids) {
            throw new common_1.BadRequestException('invalid data');
        }
        const et = await this.eventTypeService.findById(event_type);
        if (!et) {
            throw new common_1.BadRequestException('invalid data');
        }
        const invites = user_ids.map(id => ({
            receiver: id,
            event_type: event_type,
            seen: false
        }));
        const created = await this.invitModel.insertMany(invites);
        user_ids.forEach(id => {
            this.appGateway.emitToRoom(`userId_${id}`, 'send_invite');
        });
        console.log('invitation service --> send');
        console.log(created);
        return created;
    }
    async seen(uid) {
        const unseens = await this.invitModel.updateMany({ receiver: uid, seen: false }, { $set: { seen: true } });
        return unseens.modifiedCount;
    }
    async deleteMany(dto) {
        const res = await this.invitModel.deleteMany(dto);
        return res.deletedCount;
    }
};
exports.InvitationService = InvitationService;
exports.InvitationService = InvitationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(invitation_schema_schema_1.Invitation.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        users_service_1.UserService,
        eventtypes_service_1.EventtypesService,
        invitation_gateway_1.InvitationGateway])
], InvitationService);
//# sourceMappingURL=invitation.service.js.map