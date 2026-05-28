import { RuleCreateDto } from '../dto/create-rule.dto';
import { UpdateRuleDto } from '../dto/update-rule.dto';
import { QueryRuleDto } from '../dto/query-rule.dto';
import { Rule, RuleDocument } from '../schemas/rule.schema';
import { Model } from 'mongoose';
import { EventtypesService } from './eventtypes.service';
export declare class RuleService {
    private ruleModel;
    private eventtypeService;
    constructor(ruleModel: Model<RuleDocument>, eventtypeService: EventtypesService);
    findAll(queryRuleDto: QueryRuleDto): Promise<Rule[]>;
    create(ruleCreateDto: RuleCreateDto): Promise<Rule>;
    remove(id: string): Promise<Rule | null>;
    update(id: string, updateRuleDto: UpdateRuleDto): Promise<Rule | null>;
}
