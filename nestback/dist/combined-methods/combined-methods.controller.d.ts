import { CombinedMethodsService } from './combined-methods.service';
export declare class CombinedMethodsController {
    private readonly combinedMethodsService;
    constructor(combinedMethodsService: CombinedMethodsService);
    set_eventtype_time(id: string): Promise<import("../eventtypes/schemas/event_types.schema").EventType | null>;
    delete_event_type(id: string): Promise<import("../eventtypes/schemas/event_types.schema").EventType | null>;
}
