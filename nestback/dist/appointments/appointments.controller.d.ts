import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { QueryEventDto } from './dto/query-appointment.dto';
export declare class AppointmentsController {
    private readonly appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    create(createAppointmentDto: CreateAppointmentDto): Promise<import("./schemas/appointmets.schemas").Event>;
    findAll(queryEventDto: QueryEventDto, request: Request): Promise<import("./schemas/appointmets.schemas").Event[]>;
    findMine(queryEventDto: QueryEventDto, request: Request): Promise<import("./schemas/appointmets.schemas").Event[]>;
    findById(id: string): Promise<import("./schemas/appointmets.schemas").Event | null>;
    update(id: string, updateAppointmentDto: UpdateAppointmentDto, request: Request): Promise<import("./schemas/appointmets.schemas").Event | null>;
    remove(id: string): Promise<import("./schemas/appointmets.schemas").Event | null>;
}
