import { RuleService } from '../service/rules.service';
import { RuleCreateDto } from '../dto/create-rule.dto';
import { UpdateRuleDto } from '../dto/update-rule.dto';
import { QueryRuleDto } from '../dto/query-rule.dto';
export declare class RuleController {
    private ruleService;
    constructor(ruleService: RuleService);
    create(ruleCreateDto: RuleCreateDto): Promise<import("../schemas/rule.schema").Rule>;
    findAll(queryRuleDto: QueryRuleDto): Promise<import("../schemas/rule.schema").Rule[]>;
    remove(id: string): Promise<import("../schemas/rule.schema").Rule | null>;
    update(id: string, updateRuleDto: UpdateRuleDto): Promise<import("../schemas/rule.schema").Rule | null>;
}
