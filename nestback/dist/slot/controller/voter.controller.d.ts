import { VoterService } from '../service/voter.service';
import { CreateVoterDto } from '../dto/create-voter.dto';
export declare class VoterController {
    private readonly voterService;
    constructor(voterService: VoterService);
    create(dto: CreateVoterDto): Promise<import("../schemas/voter.schema").Voter>;
}
