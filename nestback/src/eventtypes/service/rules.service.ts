import { Injectable, NotFoundException } from '@nestjs/common';
import { RuleCreateDto } from '../dto/create-rule.dto';
import { UpdateRuleDto } from '../dto/update-rule.dto';
import { QueryRuleDto } from '../dto/query-rule.dto';
import { UserService } from 'src/users/users.service';
import { Rule, RuleDocument } from '../schemas/rule.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventtypesService } from './eventtypes.service';


export class RuleService {
    constructor(@InjectModel(Rule.name) private ruleModel: Model<RuleDocument>,
    private eventtypeService: EventtypesService
    ) {}

    async findAll(queryRuleDto: QueryRuleDto): Promise<Rule[]> {
        if(queryRuleDto.event_type){
            let et = await this.eventtypeService.findById(queryRuleDto.event_type)
            if(!et){
                throw new NotFoundException('Event-Type Not Found')
            }
        }

        const rules = await this.ruleModel.find(queryRuleDto).exec()
        return rules
    }



    async create(ruleCreateDto: RuleCreateDto): Promise<Rule> {
        const et = await this.eventtypeService.findById(ruleCreateDto.event_type);
        if(!et){
            throw new NotFoundException('Event-Type not found')
        }

        console.log('rules service --> create')

        const rule = new this.ruleModel(ruleCreateDto);
        return rule.save();
    }



    async remove(id:string): Promise<Rule | null> {
        const deleted = await this.ruleModel.findByIdAndDelete(id);
        if(!deleted){
            throw new NotFoundException('Rule Not Found')
        }

        return deleted
    }


    async update(id:string, updateRuleDto:UpdateRuleDto): Promise<Rule | null> {
        if(updateRuleDto.event_type){
            const et = await this.eventtypeService.findById(updateRuleDto.event_type)
            if(!et){
                throw new NotFoundException('Event-Type Not Found')
            }
        }
        return await this.ruleModel.findByIdAndUpdate(id,updateRuleDto,{new:true})
    }

    
}