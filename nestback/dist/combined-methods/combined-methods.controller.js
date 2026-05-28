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
exports.CombinedMethodsController = void 0;
const common_1 = require("@nestjs/common");
const combined_methods_service_1 = require("./combined-methods.service");
const passport_1 = require("@nestjs/passport");
let CombinedMethodsController = class CombinedMethodsController {
    combinedMethodsService;
    constructor(combinedMethodsService) {
        this.combinedMethodsService = combinedMethodsService;
    }
    async set_eventtype_time(id) {
        return this.combinedMethodsService.setGroupEventTypeTime(id);
    }
    async delete_event_type(id) {
        return this.combinedMethodsService.deleteEventType(id);
    }
};
exports.CombinedMethodsController = CombinedMethodsController;
__decorate([
    (0, common_1.Post)(':id/set-time'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CombinedMethodsController.prototype, "set_eventtype_time", null);
__decorate([
    (0, common_1.Delete)(':id/delete-event-type'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CombinedMethodsController.prototype, "delete_event_type", null);
exports.CombinedMethodsController = CombinedMethodsController = __decorate([
    (0, common_1.Controller)('combined-methods'),
    __metadata("design:paramtypes", [combined_methods_service_1.CombinedMethodsService])
], CombinedMethodsController);
//# sourceMappingURL=combined-methods.controller.js.map