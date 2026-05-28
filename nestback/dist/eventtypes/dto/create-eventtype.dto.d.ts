export declare enum TypeEventType {
    ONE_TO_ONE = "one_to_one",
    GROUP = "group"
}
export declare enum VisibilityEventType {
    PUBLIC = "public",
    PRIVATE = "private"
}
export declare class CreateEventtypeDto {
    title: string;
    duration: number;
    gap: number;
    location: string;
    type: string;
    visibility: string;
    start: Date;
    end: Date;
    description: string;
}
