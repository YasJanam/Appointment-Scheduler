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
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const users_service_1 = require("../users/users.service");
const eventtypes_service_1 = require("../eventtypes/service/eventtypes.service");
const appointmets_schemas_1 = require("./schemas/appointmets.schemas");
const appointments_gateway_1 = require("./appointments.gateway");
let AppointmentsService = class AppointmentsService {
    eventModel;
    userService;
    eventTypeService;
    eventGateway;
    constructor(eventModel, userService, eventTypeService, eventGateway) {
        this.eventModel = eventModel;
        this.userService = userService;
        this.eventTypeService = eventTypeService;
        this.eventGateway = eventGateway;
    }
    async create(createAppointmentDto) {
        if (createAppointmentDto.user) {
            const user = await this.userService.findById(createAppointmentDto.user);
            if (!user) {
                throw new common_1.NotFoundException('user not found');
            }
        }
        if (createAppointmentDto.manager) {
            const manager = await this.userService.findById(createAppointmentDto.manager);
            if (!manager) {
                throw new common_1.NotFoundException('manager not found');
            }
        }
        if (createAppointmentDto.event_type) {
            const et = await this.eventTypeService.findById(createAppointmentDto.event_type);
            if (!et) {
                throw new common_1.NotFoundException('Event-Type Not Found');
            }
        }
        const timeFilters = { event_type: createAppointmentDto.event_type,
            $or: [
                { start: { $gte: createAppointmentDto.start, $lte: createAppointmentDto.end } },
                { end: { $gte: createAppointmentDto.start, $lte: createAppointmentDto.end } },
                { $and: [
                        { start: { $lte: createAppointmentDto.start } },
                        { end: { $gte: createAppointmentDto.end } }
                    ] }
            ]
        };
        const sample = await this.eventModel.findOne(timeFilters);
        if (sample) {
            throw new common_1.ConflictException('این زمان قبلا اخذ شده است');
        }
        const created = new this.eventModel(createAppointmentDto);
        this.eventGateway.emitToRoom(`event_type_${String(created.event_type)}`, 'create_event');
        return created.save();
    }
    async findAll(queryEventtypeDto, uid) {
        let filters = {};
        let conditions = [];
        if (queryEventtypeDto.user_id) {
            conditions.push({
                $or: [
                    { user: queryEventtypeDto.user_id },
                    { manager: queryEventtypeDto.user_id }
                ]
            });
        }
        if (queryEventtypeDto.start && queryEventtypeDto.end) {
            conditions.push({
                $or: [
                    { start: { $gte: queryEventtypeDto.start, $lte: queryEventtypeDto.end } },
                    { end: { $gte: queryEventtypeDto.start, $lte: queryEventtypeDto.end } },
                    { $and: [{ start: { $lte: queryEventtypeDto.start } }, { end: { $gte: queryEventtypeDto.end } }] }
                ]
            });
        }
        if (conditions.length > 0) {
            let newFil = { $and: conditions };
            filters = newFil;
        }
        if (queryEventtypeDto.event_type)
            filters.event_type = queryEventtypeDto.event_type;
        const events = await this.eventModel.find(filters)
            .populate('user')
            .populate('manager')
            .populate('event_type');
        let news = [];
        let role = 'user';
        for (const event of events) {
            const colors = {
                user: event.user_color,
                manager: event.manager_color
            };
            if (event.manager && event.manager._id.toString() === uid) {
                role = 'manager';
            }
            let newEvent = event;
            newEvent.color = colors[role];
            news.push(newEvent);
        }
        return news;
    }
    async findById(id) {
        const event = await this.eventModel.findById(id);
        return event;
    }
    async update(id, updateAppointmentDto, uid) {
        const event = await this.eventModel.findById(id);
        if (updateAppointmentDto.priority) {
            let pri = updateAppointmentDto.priority;
            let color = '';
            switch (pri) {
                case 'high':
                    color = 'red';
                    break;
                case 'medium':
                    color = '#54e12ae9';
                    break;
                case 'low':
                    color = '#faff00ff';
                    break;
            }
            if (event?.user?.toString() === uid) {
                updateAppointmentDto.user_color = color;
            }
            if (event?.manager?.toString() === uid) {
                updateAppointmentDto.manager_color = color;
            }
        }
        const updated = await this.eventModel.findByIdAndUpdate(id, updateAppointmentDto, { new: true }).exec();
        if (!updated) {
            throw new common_1.NotFoundException('Event Not Found');
        }
        return updated;
    }
    async remove(id) {
        const deleted = await this.eventModel.findByIdAndDelete(id);
        if (!deleted) {
            throw new common_1.NotFoundException('Event Not Found');
        }
        return deleted;
    }
    async deleteMany(updateAppointmentDto) {
        const res = await this.eventModel.deleteMany(updateAppointmentDto);
        return res.deletedCount;
    }
    async insertMany(events) {
        await this.eventModel.insertMany(events);
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(appointmets_schemas_1.Event.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        users_service_1.UserService,
        eventtypes_service_1.EventtypesService,
        appointments_gateway_1.EventGateway])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map