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
exports.EventtypesController = void 0;
const common_1 = require("@nestjs/common");
const eventtypes_service_1 = require("../service/eventtypes.service");
const create_eventtype_dto_1 = require("../dto/create-eventtype.dto");
const update_eventtype_dto_1 = require("../dto/update-eventtype.dto");
const passport_1 = require("@nestjs/passport");
const query_eventtype_dto_1 = require("../dto/query-eventtype.dto");
let EventtypesController = class EventtypesController {
    eventtypesService;
    constructor(eventtypesService) {
        this.eventtypesService = eventtypesService;
    }
    async create(createEventtypeDto, req) {
        const uid = req.user?.uid;
        if (!uid) {
            throw new common_1.UnauthorizedException('User not authentication');
        }
        return this.eventtypesService.create(createEventtypeDto, uid);
    }
    async findAll(queryEventtypeDto) {
        return this.eventtypesService.findAll(queryEventtypeDto);
    }
    async findMine(req, queryEventtypeDto) {
        const myId = req.user?.uid;
        queryEventtypeDto.user_id = myId;
        return this.eventtypesService.findAll(queryEventtypeDto);
    }
    async findById(id) {
        return this.eventtypesService.findById(id);
    }
    async update(id, updateEventtypeDto) {
        return this.eventtypesService.update(id, updateEventtypeDto);
    }
    async remove(id) {
        return this.eventtypesService.remove(id);
    }
    async change_visisbility(id) {
        return this.eventtypesService.toggle_visibility(id);
    }
};
exports.EventtypesController = EventtypesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_eventtype_dto_1.CreateEventtypeDto, Request]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_eventtype_dto_1.QueryEventtypeDto]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('mine'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request,
        query_eventtype_dto_1.QueryEventtypeDto]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "findMine", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "findById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_eventtype_dto_1.UpdateEventtypeDto]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)(':id/change-visibility'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EventtypesController.prototype, "change_visisbility", null);
exports.EventtypesController = EventtypesController = __decorate([
    (0, common_1.Controller)('event-types'),
    __metadata("design:paramtypes", [eventtypes_service_1.EventtypesService])
], EventtypesController);
//# sourceMappingURL=eventtypes.controller.js.map