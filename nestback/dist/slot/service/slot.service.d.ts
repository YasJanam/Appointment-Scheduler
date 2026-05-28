import { CreateSlotDto } from '../dto/create-slot.dto';
import { UpdateSlotDto } from '../dto/update-slot.dto';
import { QuerySlotDto } from '../dto/query-slot.dto';
import { Slot, SlotDocument } from '../schemas/slot.schema';
import { Model } from 'mongoose';
import { EventtypesService } from "../../eventtypes/service/eventtypes.service";
import { VoterService } from './voter.service';
import { Voter } from '../schemas/voter.schema';
import { SlotGateway } from './slot.gateway';
export declare class SlotService {
    private slotModel;
    private eventTypeService;
    private voterService;
    private slotGateway;
    constructor(slotModel: Model<SlotDocument>, eventTypeService: EventtypesService, voterService: VoterService, slotGateway: SlotGateway);
    create(createSlotDto: CreateSlotDto): Promise<Slot>;
    findAll(querySlotDto: QuerySlotDto): Promise<Slot[]>;
    findById(id: string): Promise<Slot | null>;
    update(id: string, updateSlotDto: UpdateSlotDto): Promise<Slot | null>;
    remove(id: string): Promise<Slot | null>;
    vote_slot(uid: string, slotId: string): Promise<Voter | null>;
    has_vote_slot(uid: string, slotId: string): Promise<boolean>;
    revoke(uid: string, slotId: string): Promise<Slot | null>;
    findBest(eventTypeId: string): Promise<Slot | null>;
}
