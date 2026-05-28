import { CreateVoterDto } from '../dto/create-voter.dto';
import { UpdateVoterDto } from '../dto/update-voter.dto';
import { Voter, VoterDocument } from '../schemas/voter.schema';
import { Model } from 'mongoose';
import { SlotService } from './slot.service';
import { UserService } from "../../users/users.service";
import { QueryVoterDto } from '../dto/query-voter.dto';
export declare class VoterService {
    private voterModel;
    private slotService;
    private userService;
    constructor(voterModel: Model<VoterDocument>, slotService: SlotService, userService: UserService);
    create(dto: CreateVoterDto): Promise<Voter>;
    findById(id: string): Promise<Voter | null>;
    update(id: string, dto: UpdateVoterDto): Promise<Voter | null>;
    findOne(dto: QueryVoterDto): Promise<Voter | null>;
    deleteMany(dto: QueryVoterDto): Promise<Number>;
    findBySlotIds(ids: string[]): Promise<Voter[]>;
}
