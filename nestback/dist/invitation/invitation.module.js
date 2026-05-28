"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvitationModule = void 0;
const common_1 = require("@nestjs/common");
const invitation_service_1 = require("./invitation.service");
const invitation_controller_1 = require("./invitation.controller");
const mongoose_1 = require("@nestjs/mongoose");
const invitation_schema_schema_1 = require("./schemas/invitation-schema.schema");
const users_module_1 = require("../users/users.module");
const eventtypes_module_1 = require("../eventtypes/eventtypes.module");
const invitation_gateway_1 = require("./invitation.gateway");
let InvitationModule = class InvitationModule {
};
exports.InvitationModule = InvitationModule;
exports.InvitationModule = InvitationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: invitation_schema_schema_1.Invitation.name, schema: invitation_schema_schema_1.InvitationSchema }]),
            users_module_1.UsersModule,
            eventtypes_module_1.EventtypesModule,
        ],
        controllers: [invitation_controller_1.InvitationController],
        providers: [invitation_service_1.InvitationService, invitation_gateway_1.InvitationGateway],
        exports: [invitation_service_1.InvitationService, invitation_gateway_1.InvitationGateway],
    })
], InvitationModule);
//# sourceMappingURL=invitation.module.js.map