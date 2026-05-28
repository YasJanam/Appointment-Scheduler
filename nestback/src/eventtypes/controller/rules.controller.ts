import { Controller, Get, Post, Body, Patch, Param,
   Delete, UseGuards, Req, 
   UnauthorizedException,
   Query} from '@nestjs/common';
import { RuleService } from '../service/rules.service';
import { RuleCreateDto } from '../dto/create-rule.dto';
import { UpdateRuleDto } from '../dto/update-rule.dto';
import { AuthGuard } from '@nestjs/passport';
import { QueryRuleDto } from '../dto/query-rule.dto';


@Controller('rules')
export class RuleController {
    constructor(private ruleService: RuleService) {}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    async create(@Body() ruleCreateDto: RuleCreateDto) {
        console.log('rules controller --> create')
        console.log(ruleCreateDto)
        return this.ruleService.create(ruleCreateDto)
    }

    @Get()
    @UseGuards(AuthGuard('jwt'))
    async findAll(@Query() queryRuleDto: QueryRuleDto) {
        return this.ruleService.findAll(queryRuleDto)
    }

    @Delete(':id')
    @UseGuards(AuthGuard('jwt'))
    async remove(@Param('id') id:string) {
        return this.ruleService.remove(id)
    }

    @Patch(':id')
    @UseGuards(AuthGuard('jwt'))
    async update(@Param('id') id:string, updateRuleDto: UpdateRuleDto) {
        return this.ruleService.update(id,updateRuleDto)
    }
}