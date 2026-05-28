"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsModule = void 0;
const common_1 = require("@nestjs/common");
const appointments_service_1 = require("./appointments.service");
const appointments_controller_1 = require("./appointments.controller");
const mongoose_1 = require("@nestjs/mongoose");
const appointmets_schemas_1 = require("./schemas/appointmets.schemas");
const users_module_1 = require("../users/users.module");
const eventtypes_module_1 = require("../eventtypes/eventtypes.module");
const appointments_gateway_1 = require("./appointments.gateway");
let AppointmentsModule = class AppointmentsModule {
};
exports.AppointmentsModule = AppointmentsModule;
exports.AppointmentsModule = AppointmentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: appointmets_schemas_1.Event.name, schema: appointmets_schemas_1.EventSchema }]),
            users_module_1.UsersModule,
            (0, common_1.forwardRef)(() => eventtypes_module_1.EventtypesModule),
        ],
        controllers: [appointments_controller_1.AppointmentsController],
        providers: [appointments_service_1.AppointmentsService, appointments_gateway_1.EventGateway],
        exports: [appointments_service_1.AppointmentsService, appointments_gateway_1.EventGateway],
    })
], AppointmentsModule);
//# sourceMappingURL=appointments.module.js.map