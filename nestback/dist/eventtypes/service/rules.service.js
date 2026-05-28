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
exports.RuleService = void 0;
const common_1 = require("@nestjs/common");
const rule_schema_1 = require("../schemas/rule.schema");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const eventtypes_service_1 = require("./eventtypes.service");
let RuleService = class RuleService {
    ruleModel;
    eventtypeService;
    constructor(ruleModel, eventtypeService) {
        this.ruleModel = ruleModel;
        this.eventtypeService = eventtypeService;
    }
    async findAll(queryRuleDto) {
        if (queryRuleDto.event_type) {
            let et = await this.eventtypeService.findById(queryRuleDto.event_type);
            if (!et) {
                throw new common_1.NotFoundException('Event-Type Not Found');
            }
        }
        const rules = await this.ruleModel.find(queryRuleDto).exec();
        return rules;
    }
    async create(ruleCreateDto) {
        const et = await this.eventtypeService.findById(ruleCreateDto.event_type);
        if (!et) {
            throw new common_1.NotFoundException('Event-Type not found');
        }
        console.log('rules service --> create');
        const rule = new this.ruleModel(ruleCreateDto);
        return rule.save();
    }
    async remove(id) {
        const deleted = await this.ruleModel.findByIdAndDelete(id);
        if (!deleted) {
            throw new common_1.NotFoundException('Rule Not Found');
        }
        return deleted;
    }
    async update(id, updateRuleDto) {
        if (updateRuleDto.event_type) {
            const et = await this.eventtypeService.findById(updateRuleDto.event_type);
            if (!et) {
                throw new common_1.NotFoundException('Event-Type Not Found');
            }
        }
        return await this.ruleModel.findByIdAndUpdate(id, updateRuleDto, { new: true });
    }
};
exports.RuleService = RuleService;
exports.RuleService = RuleService = __decorate([
    __param(0, (0, mongoose_1.InjectModel)(rule_schema_1.Rule.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        eventtypes_service_1.EventtypesService])
], RuleService);
//# sourceMappingURL=rules.service.js.map