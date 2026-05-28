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
exports.VoterService = void 0;
const common_1 = require("@nestjs/common");
const voter_schema_1 = require("../schemas/voter.schema");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const slot_service_1 = require("./slot.service");
const users_service_1 = require("../../users/users.service");
const common_2 = require("@nestjs/common");
let VoterService = class VoterService {
    voterModel;
    slotService;
    userService;
    constructor(voterModel, slotService, userService) {
        this.voterModel = voterModel;
        this.slotService = slotService;
        this.userService = userService;
    }
    async create(dto) {
        const slot = await this.slotService.findById(dto.slot);
        if (!slot) {
            throw new common_1.BadRequestException('Invalid Data');
        }
        const user = await this.userService.findById(dto.user);
        if (!user) {
            throw new common_1.BadRequestException('Invalid Data');
        }
        const newVoter = new this.voterModel(dto);
        return newVoter.save();
    }
    async findById(id) {
        const voter = await this.voterModel.findById(id);
        if (!voter) {
            throw new common_1.NotFoundException('Voter Not Found');
        }
        return voter;
    }
    async update(id, dto) {
        if (dto.slot) {
            const slot = await this.slotService.findById(dto.slot);
            if (!slot) {
                throw new common_1.BadRequestException('Invalid Data');
            }
        }
        if (dto.user) {
            const user = await this.userService.findById(dto.user);
            if (!user) {
                throw new common_1.BadRequestException('Invalid Data');
            }
        }
        const updated = this.voterModel.findByIdAndUpdate(id, dto, { new: true });
        if (!updated) {
            throw new common_1.NotFoundException('Voter Not Found');
        }
        return updated;
    }
    async findOne(dto) {
        const voter = await this.voterModel.findOne(dto);
        return voter;
    }
    async deleteMany(dto) {
        const res = await this.voterModel.deleteMany(dto);
        return res.deletedCount;
    }
    async findBySlotIds(ids) {
        const voters = await this.voterModel.find({ slot: { $in: ids } });
        return voters;
    }
};
exports.VoterService = VoterService;
exports.VoterService = VoterService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(voter_schema_1.Voter.name)),
    __param(1, (0, common_2.Inject)((0, common_1.forwardRef)(() => slot_service_1.SlotService))),
    __metadata("design:paramtypes", [mongoose_2.Model,
        slot_service_1.SlotService,
        users_service_1.UserService])
], VoterService);
//# sourceMappingURL=voter.service.js.map