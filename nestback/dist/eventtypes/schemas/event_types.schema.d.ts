import { HydratedDocument } from 'mongoose';
import { Types } from 'mongoose';
export type EventTypeDocument = HydratedDocument<EventType>;
export declare class EventType {
    title: string;
    duration: Number;
    gap: Number;
    owner: Types.ObjectId;
    location: string;
    type: string;
    visibility: string;
    start: Date;
    end: Date;
    description: String;
}
export declare const EventTypeSchema: import("mongoose").Schema<EventType, import("mongoose").Model<EventType, any, any, any, any, any, EventType>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EventType, import("mongoose").Document<unknown, {}, EventType, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    duration?: import("mongoose").SchemaDefinitionProperty<Number, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    gap?: import("mongoose").SchemaDefinitionProperty<Number, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    owner?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    location?: import("mongoose").SchemaDefinitionProperty<string, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<string, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    visibility?: import("mongoose").SchemaDefinitionProperty<string, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    start?: import("mongoose").SchemaDefinitionProperty<Date, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    end?: import("mongoose").SchemaDefinitionProperty<Date, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<String, EventType, import("mongoose").Document<unknown, {}, EventType, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<EventType & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, EventType>;
