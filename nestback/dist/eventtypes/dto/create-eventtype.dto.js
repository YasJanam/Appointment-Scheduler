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
exports.CreateEventtypeDto = exports.VisibilityEventType = exports.TypeEventType = void 0;
const class_validator_1 = require("class-validator");
var TypeEventType;
(function (TypeEventType) {
    TypeEventType["ONE_TO_ONE"] = "one_to_one";
    TypeEventType["GROUP"] = "group";
})(TypeEventType || (exports.TypeEventType = TypeEventType = {}));
var VisibilityEventType;
(function (VisibilityEventType) {
    VisibilityEventType["PUBLIC"] = "public";
    VisibilityEventType["PRIVATE"] = "private";
})(VisibilityEventType || (exports.VisibilityEventType = VisibilityEventType = {}));
class CreateEventtypeDto {
    title;
    duration;
    gap;
    location;
    type;
    visibility;
    start;
    end;
    description;
}
exports.CreateEventtypeDto = CreateEventtypeDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEventtypeDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateEventtypeDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateEventtypeDto.prototype, "gap", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEventtypeDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(TypeEventType),
    __metadata("design:type", String)
], CreateEventtypeDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(VisibilityEventType),
    __metadata("design:type", String)
], CreateEventtypeDto.prototype, "visibility", void 0);
__decorate([
    (0, class_validator_1.IsDate)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], CreateEventtypeDto.prototype, "start", void 0);
__decorate([
    (0, class_validator_1.IsDate)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], CreateEventtypeDto.prototype, "end", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEventtypeDto.prototype, "description", void 0);
//# sourceMappingURL=create-eventtype.dto.js.map