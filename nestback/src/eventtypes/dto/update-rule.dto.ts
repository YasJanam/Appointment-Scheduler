import { PartialType } from "@nestjs/mapped-types";
import { RuleCreateDto } from "./create-rule.dto";


export class UpdateRuleDto extends PartialType(RuleCreateDto) {}