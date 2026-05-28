"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CombinedMethodsModule = void 0;
const common_1 = require("@nestjs/common");
const combined_methods_service_1 = require("./combined-methods.service");
const combined_methods_controller_1 = require("./combined-methods.controller");
const slot_module_1 = require("../slot/slot.module");
const eventtypes_module_1 = require("../eventtypes/eventtypes.module");
const appointments_module_1 = require("../appointments/appointments.module");
const invitation_module_1 = require("../invitation/invitation.module");
let CombinedMethodsModule = class CombinedMethodsModule {
};
exports.CombinedMethodsModule = CombinedMethodsModule;
exports.CombinedMethodsModule = CombinedMethodsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            appointments_module_1.AppointmentsModule,
            eventtypes_module_1.EventtypesModule,
            slot_module_1.SlotModule,
            invitation_module_1.InvitationModule
        ],
        controllers: [combined_methods_controller_1.CombinedMethodsController],
        providers: [combined_methods_service_1.CombinedMethodsService],
    })
], CombinedMethodsModule);
//# sourceMappingURL=combined-methods.module.js.map