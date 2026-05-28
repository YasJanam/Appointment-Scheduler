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
exports.InvitationController = exports.SendEventBody = void 0;
const common_1 = require("@nestjs/common");
const invitation_service_1 = require("./invitation.service");
const create_invitation_dto_1 = require("./dto/create-invitation.dto");
const passport_1 = require("@nestjs/passport");
const query_invitation_dto_1 = require("./dto/query-invitation.dto");
class SendEventBody {
    user_ids;
    event_type;
}
exports.SendEventBody = SendEventBody;
let InvitationController = class InvitationController {
    invitationService;
    constructor(invitationService) {
        this.invitationService = invitationService;
    }
    async create(createInvitationDto) {
        return this.invitationService.create(createInvitationDto);
    }
    async findAll(queryInvitation) {
        return this.invitationService.findAll(queryInvitation);
    }
    async findMine(queryInvitation, request) {
        const uid = request.user?.uid;
        return this.invitationService.findMyInvitationsWithMoreDetails(uid, queryInvitation);
    }
    async unseen_count(request) {
        const uid = request.user?.uid;
        const unseens = await this.invitationService.findUnseens(uid);
        return { count: unseens.length };
    }
    async send_invits(body) {
        return this.invitationService.send(body.event_type, body.user_ids);
    }
    async seen(request) {
        const uid = request.user?.uid;
        return this.invitationService.seen(uid);
    }
    async remove(id) {
        return this.invitationService.remove(id);
    }
};
exports.InvitationController = InvitationController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_invitation_dto_1.CreateInvitationDto]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_invitation_dto_1.QueryInvitationDto]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('mine'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_invitation_dto_1.QueryInvitationDto, Request]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "findMine", null);
__decorate([
    (0, common_1.Get)('unseen-count'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "unseen_count", null);
__decorate([
    (0, common_1.Post)('send'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SendEventBody]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "send_invits", null);
__decorate([
    (0, common_1.Patch)('seen'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "seen", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InvitationController.prototype, "remove", null);
exports.InvitationController = InvitationController = __decorate([
    (0, common_1.Controller)('invitation'),
    __metadata("design:paramtypes", [invitation_service_1.InvitationService])
], InvitationController);
//# sourceMappingURL=invitation.controller.js.map