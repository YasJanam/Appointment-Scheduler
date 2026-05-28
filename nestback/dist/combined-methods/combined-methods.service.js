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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CombinedMethodsService = void 0;
const common_1 = require("@nestjs/common");
const voter_service_1 = require("../slot/service/voter.service");
const slot_service_1 = require("../slot/service/slot.service");
const appointments_service_1 = require("../appointments/appointments.service");
const eventtypes_service_1 = require("../eventtypes/service/eventtypes.service");
const invitation_service_1 = require("../invitation/invitation.service");
const create_appointment_dto_1 = require("../appointments/dto/create-appointment.dto");
let CombinedMethodsService = class CombinedMethodsService {
    voterService;
    slotService;
    eventService;
    eventTypeService;
    invitService;
    constructor(voterService, slotService, eventService, eventTypeService, invitService) {
        this.voterService = voterService;
        this.slotService = slotService;
        this.eventService = eventService;
        this.eventTypeService = eventTypeService;
        this.invitService = invitService;
    }
    async setGroupEventTypeTime(id) {
        const type = await this.eventTypeService.findById(id);
        if (!type) {
            throw new common_1.NotFoundException('EventType Not Found');
        }
        const hasTime = (type.start && type.end) ? true : false;
        const best = await this.slotService.findBest(id);
        if (!best) {
            throw new common_1.BadRequestException('vote a slot');
        }
        if (hasTime) {
            await this.eventService.deleteMany({ event_type: id, status: 'pending' });
        }
        let slots = await this.slotService.findAll({ event_type: id });
        const slotIds = slots.map(s => s._id.toString());
        let voters = await this.voterService.findBySlotIds(slotIds);
        let users = voters.map(v => v.user.toString());
        users = [...new Set(users)];
        console.log('slots');
        console.log(slotIds);
        console.log('voters');
        console.log(voters);
        console.log('users');
        console.log(users);
        let ownerId = String(type.owner);
        users = users.filter(u => u !== ownerId);
        let eventsNew = [];
        eventsNew = users.map(user => ({
            user: user,
            event_type: id,
            title: type.title,
            description: type.description,
            start: best.start,
            end: best.end,
            type: 'group'
        }));
        eventsNew.push({
            manager: ownerId,
            event_type: id,
            title: type.title,
            description: type.description,
            start: best.start,
            end: best.end,
            type: 'group'
        });
        await this.eventService.insertMany(eventsNew);
        let body = {
            start: best.start,
            end: best.end
        };
        const newtype = await this.eventTypeService.findByIdAndUpdate(id, body);
        return newtype;
    }
    async deleteEventType(id) {
        const num = await this.invitService.deleteMany({ event_type: id });
        const num2 = await this.eventService.deleteMany({ event_type: id, status: { $in: [create_appointment_dto_1.StatusEnum.PENDING.toString(), create_appointment_dto_1.StatusEnum.ONGOING.toString()] } });
        const type = await this.eventTypeService.remove(id);
        return type;
    }
};
exports.CombinedMethodsService = CombinedMethodsService;
exports.CombinedMethodsService = CombinedMethodsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [voter_service_1.VoterService,
        slot_service_1.SlotService,
        appointments_service_1.AppointmentsService,
        eventtypes_service_1.EventtypesService,
        invitation_service_1.InvitationService])
], CombinedMethodsService);
//# sourceMappingURL=combined-methods.service.js.map