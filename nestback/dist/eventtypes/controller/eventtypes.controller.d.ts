import { EventtypesService } from '../service/eventtypes.service';
import { CreateEventtypeDto } from '../dto/create-eventtype.dto';
import { UpdateEventtypeDto } from '../dto/update-eventtype.dto';
import { QueryEventtypeDto } from '../dto/query-eventtype.dto';
export declare class EventtypesController {
    private readonly eventtypesService;
    constructor(eventtypesService: EventtypesService);
    create(createEventtypeDto: CreateEventtypeDto, req: Request): Promise<import("../schemas/event_types.schema").EventType>;
    findAll(queryEventtypeDto: QueryEventtypeDto): Promise<import("../schemas/event_types.schema").EventType[]>;
    findMine(req: Request, queryEventtypeDto: QueryEventtypeDto): Promise<import("../schemas/event_types.schema").EventType[]>;
    findById(id: string): Promise<import("../schemas/event_types.schema").EventType | null>;
    update(id: string, updateEventtypeDto: UpdateEventtypeDto): Promise<import("../schemas/event_types.schema").EventType | null>;
    remove(id: string): Promise<boolean>;
    change_visisbility(id: string): Promise<import("../schemas/event_types.schema").EventType | null>;
}
