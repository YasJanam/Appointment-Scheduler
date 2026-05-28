"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventtypesModule = void 0;
const common_1 = require("@nestjs/common");
const eventtypes_service_1 = require("./service/eventtypes.service");
const eventtypes_controller_1 = require("./controller/eventtypes.controller");
const mongoose_1 = require("@nestjs/mongoose");
const event_types_schema_1 = require("./schemas/event_types.schema");
const rule_schema_1 = require("./schemas/rule.schema");
const rules_controller_1 = require("./controller/rules.controller");
const rules_service_1 = require("./service/rules.service");
const appointments_module_1 = require("../appointments/appointments.module");
const slot_module_1 = require("../slot/slot.module");
let EventtypesModule = class EventtypesModule {
};
exports.EventtypesModule = EventtypesModule;
exports.EventtypesModule = EventtypesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: event_types_schema_1.EventType.name, schema: event_types_schema_1.EventTypeSchema }]),
            mongoose_1.MongooseModule.forFeature([{ name: rule_schema_1.Rule.name, schema: rule_schema_1.RuleSchema }]),
            (0, common_1.forwardRef)(() => appointments_module_1.AppointmentsModule),
            (0, common_1.forwardRef)(() => slot_module_1.SlotModule),
        ],
        controllers: [
            eventtypes_controller_1.EventtypesController,
            rules_controller_1.RuleController
        ],
        providers: [
            eventtypes_service_1.EventtypesService,
            rules_service_1.RuleService
        ],
        exports: [
            eventtypes_service_1.EventtypesService,
            rules_service_1.RuleService,
        ],
    })
], EventtypesModule);
//# sourceMappingURL=eventtypes.module.js.map