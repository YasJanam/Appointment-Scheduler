export declare enum TypeEnum {
    ONE_TO_ONE = "one_to_one",
    GROUP = "group"
}
export declare enum PriorityEnum {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high"
}
export declare enum StatusEnum {
    PENDING = "pending",
    ONGOING = "ongoing",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class CreateAppointmentDto {
    title: string;
    start: Date;
    end: Date;
    user: string;
    manager: string;
    event_type: string;
    color: string;
    manager_color: string;
    user_color: string;
    type: string;
    priority: string;
    status: string;
    description: string;
}
