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
exports.SlotController = void 0;
const common_1 = require("@nestjs/common");
const slot_service_1 = require("../service/slot.service");
const create_slot_dto_1 = require("../dto/create-slot.dto");
const update_slot_dto_1 = require("../dto/update-slot.dto");
const query_slot_dto_1 = require("../dto/query-slot.dto");
const passport_1 = require("@nestjs/passport");
const voter_service_1 = require("../service/voter.service");
let SlotController = class SlotController {
    slotService;
    voterService;
    constructor(slotService, voterService) {
        this.slotService = slotService;
        this.voterService = voterService;
    }
    async create(createSlotDto) {
        return this.slotService.create(createSlotDto);
    }
    async findAll(query) {
        return this.slotService.findAll(query);
    }
    async findById(id) {
        return this.slotService.findById(id);
    }
    async update(id, updateSlotDto) {
        return this.slotService.update(id, updateSlotDto);
    }
    async remove(id) {
        return this.slotService.remove(id);
    }
    async vote_slot(id, request) {
        const uid = request.user?.uid;
        return this.slotService.vote_slot(uid, id);
    }
    async has_vote_slot(id, request) {
        const uid = request.user?.uid;
        return this.slotService.has_vote_slot(uid, id);
    }
    async revoke(id, request) {
        const uid = request.user?.uid;
        console.log('slot controller --> revoke');
        return this.slotService.revoke(uid, id);
    }
};
exports.SlotController = SlotController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_slot_dto_1.CreateSlotDto]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_slot_dto_1.QuerySlotDto]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "findById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_slot_dto_1.UpdateSlotDto]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/vote'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Request]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "vote_slot", null);
__decorate([
    (0, common_1.Get)(':id/has-voted'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Request]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "has_vote_slot", null);
__decorate([
    (0, common_1.Patch)(':id/revoke'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Request]),
    __metadata("design:returntype", Promise)
], SlotController.prototype, "revoke", null);
exports.SlotController = SlotController = __decorate([
    (0, common_1.Controller)('slots'),
    __metadata("design:paramtypes", [slot_service_1.SlotService,
        voter_service_1.VoterService])
], SlotController);
//# sourceMappingURL=slot.controller.js.map