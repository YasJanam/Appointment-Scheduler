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
exports.SlotSchema = exports.Slot = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let Slot = class Slot {
    choice_count;
    event_type;
    start;
    end;
    color;
};
exports.Slot = Slot;
__decorate([
    (0, mongoose_1.Prop)({ default: 1 }),
    __metadata("design:type", Number)
], Slot.prototype, "choice_count", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'EventType' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Slot.prototype, "event_type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Slot.prototype, "start", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Slot.prototype, "end", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: false, default: '#3788d8' }),
    __metadata("design:type", String)
], Slot.prototype, "color", void 0);
exports.Slot = Slot = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Slot);
exports.SlotSchema = mongoose_1.SchemaFactory.createForClass(Slot);
//# sourceMappingURL=slot.schema.js.map