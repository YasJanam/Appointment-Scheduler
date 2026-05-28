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
exports.EventSchema = exports.Event = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let Event = class Event {
    title;
    start;
    end;
    user;
    manager;
    event_type;
    color;
    manager_color;
    user_color;
    type;
    priority;
    status;
    description;
};
exports.Event = Event;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Event.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Event.prototype, "start", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Event.prototype, "end", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Event.prototype, "user", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Event.prototype, "manager", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'EventType' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Event.prototype, "event_type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '#3788d8' }),
    __metadata("design:type", String)
], Event.prototype, "color", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '#3788d8' }),
    __metadata("design:type", String)
], Event.prototype, "manager_color", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '#3788d8' }),
    __metadata("design:type", String)
], Event.prototype, "user_color", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['one_to_one', 'group'], default: 'one_to_one' }),
    __metadata("design:type", String)
], Event.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['low', 'medium', 'high'] }),
    __metadata("design:type", String)
], Event.prototype, "priority", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String,
        enum: ['pending', 'ongoing', 'completed', 'cancelled'],
        default: 'pending'
    }),
    __metadata("design:type", String)
], Event.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Event.prototype, "description", void 0);
exports.Event = Event = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Event);
exports.EventSchema = mongoose_1.SchemaFactory.createForClass(Event);
//# sourceMappingURL=appointmets.schemas.js.map