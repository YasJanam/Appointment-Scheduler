import { VoterService } from "../slot/service/voter.service";
import { SlotService } from "../slot/service/slot.service";
import { AppointmentsService } from "../appointments/appointments.service";
import { EventtypesService } from "../eventtypes/service/eventtypes.service";
import { EventType } from "../eventtypes/schemas/event_types.schema";
import { InvitationService } from "../invitation/invitation.service";
export declare class CombinedMethodsService {
    private voterService;
    private slotService;
    private eventService;
    private eventTypeService;
    private invitService;
    constructor(voterService: VoterService, slotService: SlotService, eventService: AppointmentsService, eventTypeService: EventtypesService, invitService: InvitationService);
    setGroupEventTypeTime(id: string): Promise<EventType | null>;
    deleteEventType(id: string): Promise<EventType | null>;
}
