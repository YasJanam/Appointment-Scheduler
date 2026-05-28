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
exports.RuleSchema = exports.Rule = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let Rule = class Rule {
    timezone;
    start;
    event_type;
    duration;
    day_of_week;
};
exports.Rule = Rule;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Rule.prototype, "timezone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Rule.prototype, "start", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.Types.ObjectId, ref: 'EventType' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Rule.prototype, "event_type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 60 }),
    __metadata("design:type", Number)
], Rule.prototype, "duration", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 1 }),
    __metadata("design:type", Number)
], Rule.prototype, "day_of_week", void 0);
exports.Rule = Rule = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Rule);
exports.RuleSchema = mongoose_1.SchemaFactory.createForClass(Rule);
//# sourceMappingURL=rule.schema.js.map