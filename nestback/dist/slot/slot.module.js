"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SlotModule = void 0;
const common_1 = require("@nestjs/common");
const slot_service_1 = require("./service/slot.service");
const slot_controller_1 = require("./controller/slot.controller");
const mongoose_1 = require("@nestjs/mongoose");
const slot_schema_1 = require("./schemas/slot.schema");
const voter_schema_1 = require("./schemas/voter.schema");
const voter_service_1 = require("./service/voter.service");
const voter_controller_1 = require("./controller/voter.controller");
const users_module_1 = require("../users/users.module");
const eventtypes_module_1 = require("../eventtypes/eventtypes.module");
const slot_gateway_1 = require("./service/slot.gateway");
let SlotModule = class SlotModule {
};
exports.SlotModule = SlotModule;
exports.SlotModule = SlotModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: slot_schema_1.Slot.name, schema: slot_schema_1.SlotSchema }]),
            mongoose_1.MongooseModule.forFeature([{ name: voter_schema_1.Voter.name, schema: voter_schema_1.VoterSchema }]),
            users_module_1.UsersModule,
            (0, common_1.forwardRef)(() => eventtypes_module_1.EventtypesModule)
        ],
        controllers: [
            slot_controller_1.SlotController,
            voter_controller_1.VoterController
        ],
        providers: [
            slot_service_1.SlotService,
            voter_service_1.VoterService,
            slot_gateway_1.SlotGateway
        ],
        exports: [
            slot_service_1.SlotService,
            voter_service_1.VoterService,
            slot_gateway_1.SlotGateway
        ],
    })
], SlotModule);
//# sourceMappingURL=slot.module.js.map