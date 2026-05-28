import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { QueryEventDto } from './dto/query-appointment.dto';
import { EventDocument } from './schemas/appointmets.schemas';
import { Model } from 'mongoose';
import { UserService } from "../users/users.service";
import { EventtypesService } from "../eventtypes/service/eventtypes.service";
import { Event } from './schemas/appointmets.schemas';
import { EventGateway } from './appointments.gateway';
export declare class AppointmentsService {
    private eventModel;
    private userService;
    private eventTypeService;
    private eventGateway;
    constructor(eventModel: Model<EventDocument>, userService: UserService, eventTypeService: EventtypesService, eventGateway: EventGateway);
    create(createAppointmentDto: CreateAppointmentDto): Promise<Event>;
    findAll(queryEventtypeDto: QueryEventDto, uid: string): Promise<Event[]>;
    findById(id: string): Promise<Event | null>;
    update(id: string, updateAppointmentDto: UpdateAppointmentDto, uid: string): Promise<Event | null>;
    remove(id: string): Promise<Event | null>;
    deleteMany(updateAppointmentDto: UpdateAppointmentDto): Promise<Number>;
    insertMany(events: CreateAppointmentDto[]): Promise<void>;
}
