import { SlotService } from '../service/slot.service';
import { CreateSlotDto } from '../dto/create-slot.dto';
import { UpdateSlotDto } from '../dto/update-slot.dto';
import { QuerySlotDto } from '../dto/query-slot.dto';
import { VoterService } from '../service/voter.service';
export declare class SlotController {
    private readonly slotService;
    private readonly voterService;
    constructor(slotService: SlotService, voterService: VoterService);
    create(createSlotDto: CreateSlotDto): Promise<import("../schemas/slot.schema").Slot>;
    findAll(query: QuerySlotDto): Promise<import("../schemas/slot.schema").Slot[]>;
    findById(id: string): Promise<import("../schemas/slot.schema").Slot | null>;
    update(id: string, updateSlotDto: UpdateSlotDto): Promise<import("../schemas/slot.schema").Slot | null>;
    remove(id: string): Promise<import("../schemas/slot.schema").Slot | null>;
    vote_slot(id: string, request: Request): Promise<import("../schemas/voter.schema").Voter | null>;
    has_vote_slot(id: string, request: Request): Promise<boolean>;
    revoke(id: string, request: Request): Promise<import("../schemas/slot.schema").Slot | null>;
}
