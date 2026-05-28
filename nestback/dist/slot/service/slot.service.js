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
exports.SlotService = void 0;
const common_1 = require("@nestjs/common");
const slot_schema_1 = require("../schemas/slot.schema");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const eventtypes_service_1 = require("../../eventtypes/service/eventtypes.service");
const voter_service_1 = require("./voter.service");
const create_voter_dto_1 = require("../dto/create-voter.dto");
const slot_gateway_1 = require("./slot.gateway");
let SlotService = class SlotService {
    slotModel;
    eventTypeService;
    voterService;
    slotGateway;
    constructor(slotModel, eventTypeService, voterService, slotGateway) {
        this.slotModel = slotModel;
        this.eventTypeService = eventTypeService;
        this.voterService = voterService;
        this.slotGateway = slotGateway;
    }
    async create(createSlotDto) {
        const et = await this.eventTypeService.findById(createSlotDto.event_type);
        if (!et) {
            throw new common_1.NotFoundException('EventType not found');
        }
        const slot = new this.slotModel(createSlotDto);
        const saved = await slot.save();
        const createVoterDto = new create_voter_dto_1.CreateVoterDto();
        createVoterDto.user = String(et.owner);
        createVoterDto.slot = String(saved._id);
        const voter = await this.voterService.create(createVoterDto);
        console.log('slot service --> create slot');
        this.slotGateway.emitToRoom(`event_type_${saved.event_type.toString()}`, 'create_slot');
        return saved;
    }
    async findAll(querySlotDto) {
        let filters = {};
        if (querySlotDto.event_type) {
            filters.event_type = querySlotDto.event_type;
        }
        if (querySlotDto.start && querySlotDto.end) {
            filters.$or = [
                { start: { $gte: querySlotDto.start, $lte: querySlotDto.end } },
                { end: { $gte: querySlotDto.start, $lte: querySlotDto.end } },
                { $and: [{ start: { $lte: querySlotDto.start } }, { end: { $gte: querySlotDto.end } }] }
            ];
        }
        const slots = await this.slotModel.find(filters).sort({ choice_count: -1 });
        return slots;
    }
    async findById(id) {
        const slot = await this.slotModel.findById(id);
        if (!slot) {
            throw new common_1.NotFoundException('Slot Not Found');
        }
        return slot;
    }
    async update(id, updateSlotDto) {
        if (updateSlotDto.event_type) {
            const et = this.eventTypeService.findById(updateSlotDto.event_type);
            if (!et) {
                throw new common_1.BadRequestException('invalid event-type');
            }
        }
        const updated = await this.slotModel.findByIdAndUpdate(id, updateSlotDto, { new: true });
        if (!updated) {
            throw new common_1.NotFoundException('Slot Not Found');
        }
        return updated;
    }
    async remove(id) {
        const deleted = await this.slotModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            throw new common_1.NotFoundException('slot not found');
        }
        return deleted;
    }
    async vote_slot(uid, slotId) {
        const slot = await this.slotModel.findById(slotId);
        if (!slot) {
            throw new common_1.NotFoundException('Slot Not Found');
        }
        const voter = await this.voterService.findOne({ user: uid, slot: slotId });
        if (voter) {
            throw new common_1.ConflictException(' شما قبلا این زمان را انتخاب کرده اید ');
        }
        const newVoter = await this.voterService.create({ user: uid, slot: slotId });
        console.log('slot service --> vote');
        console.log(newVoter);
        await this.slotModel.findOneAndUpdate({ _id: slotId }, { $inc: { choice_count: 1 } });
        this.slotGateway.emitToRoom(`event_type_${slot.event_type.toString()}`, 'change_slot');
        return newVoter;
    }
    async has_vote_slot(uid, slotId) {
        const slot = await this.slotModel.findById(slotId);
        if (!slot) {
            throw new common_1.NotFoundException('slot not found');
        }
        const voter = await this.voterService.findOne({ user: uid, slot: slotId });
        console.log('slot service --> has_vote');
        console.log(`${voter}`);
        if (voter) {
            return true;
        }
        return false;
    }
    async revoke(uid, slotId) {
        const slot = await this.slotModel.findById(slotId);
        if (!slotId) {
            throw new common_1.NotFoundException('slot not found');
        }
        console.log(slotId);
        const delCount = await this.voterService.deleteMany({ user: uid, slot: slotId });
        console.log(delCount);
        if (delCount === 0) {
            throw new common_1.NotFoundException('No votes found to delete');
        }
        await this.slotModel.updateOne({ _id: slotId }, { $inc: { choice_count: -1 } });
        if (slot)
            this.slotGateway.emitToRoom(`event_type_${slot.event_type.toString()}`, 'change_slot');
        console.log('slot service --> revoke');
        console.log(slot);
        return slot;
    }
    async findBest(eventTypeId) {
        const slot = await this.slotModel.findOne({ event_type: eventTypeId }).sort({ choice_count: -1 });
        return slot;
    }
};
exports.SlotService = SlotService;
exports.SlotService = SlotService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(slot_schema_1.Slot.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        eventtypes_service_1.EventtypesService,
        voter_service_1.VoterService,
        slot_gateway_1.SlotGateway])
], SlotService);
//# sourceMappingURL=slot.service.js.map