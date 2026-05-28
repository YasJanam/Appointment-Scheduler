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
exports.EventtypesService = void 0;
const common_1 = require("@nestjs/common");
const event_types_schema_1 = require("../schemas/event_types.schema");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let EventtypesService = class EventtypesService {
    eventTypeModel;
    constructor(eventTypeModel) {
        this.eventTypeModel = eventTypeModel;
    }
    async create(createEventtypeDto, uid) {
        const event_type = new this.eventTypeModel({
            ...createEventtypeDto,
            owner: uid
        });
        return event_type.save();
    }
    async findAll(queryEventtypeDto) {
        let filters = {};
        if (queryEventtypeDto.user_id) {
            filters.owner = queryEventtypeDto.user_id;
        }
        if (queryEventtypeDto.visibility) {
            filters.visibility = queryEventtypeDto.visibility;
        }
        if (queryEventtypeDto.type) {
            filters.type = queryEventtypeDto.type;
        }
        const allFind = await this.eventTypeModel.find(filters).exec();
        return allFind;
    }
    async findById(id) {
        const type = await this.eventTypeModel.findById(id).exec();
        return type;
    }
    async update(id, updateEventtypeDto) {
        const updated = await this.eventTypeModel.findByIdAndUpdate(id, updateEventtypeDto, { new: true }).exec();
        if (!updated) {
            throw new common_1.NotFoundException('event-type not found');
        }
        return updated;
    }
    async remove(id) {
        const deleted = await this.eventTypeModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            return false;
        }
        return true;
    }
    async toggle_visibility(id) {
        const updated = await this.eventTypeModel.findById(id);
        if (!updated) {
            throw new common_1.NotFoundException('Event-Type not found');
        }
        if (updated.visibility === 'public') {
            updated.visibility = 'private';
        }
        else {
            updated.visibility = 'public';
        }
        await updated.save();
        return updated;
    }
    async findByIdAndUpdate(id, dto) {
        const type = await this.eventTypeModel.findByIdAndUpdate(id, dto, { new: true });
        if (!type)
            throw new common_1.NotFoundException('Event-Type not found');
        return type;
    }
};
exports.EventtypesService = EventtypesService;
exports.EventtypesService = EventtypesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(event_types_schema_1.EventType.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], EventtypesService);
//# sourceMappingURL=eventtypes.service.js.map