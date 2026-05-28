import { CreateEventtypeDto } from '../dto/create-eventtype.dto';
import { UpdateEventtypeDto } from '../dto/update-eventtype.dto';
import { QueryEventtypeDto } from '../dto/query-eventtype.dto';
import { EventType, EventTypeDocument } from '../schemas/event_types.schema';
import { Model } from 'mongoose';
export declare class EventtypesService {
    private eventTypeModel;
    constructor(eventTypeModel: Model<EventTypeDocument>);
    create(createEventtypeDto: CreateEventtypeDto, uid: string): Promise<EventType>;
    findAll(queryEventtypeDto: QueryEventtypeDto): Promise<EventType[]>;
    findById(id: string): Promise<EventType | null>;
    update(id: string, updateEventtypeDto: UpdateEventtypeDto): Promise<EventType | null>;
    remove(id: string): Promise<boolean>;
    toggle_visibility(id: string): Promise<EventType | null>;
    findByIdAndUpdate(id: string, dto: UpdateEventtypeDto): Promise<EventType | null>;
}
