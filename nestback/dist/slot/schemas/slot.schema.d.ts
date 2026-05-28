import { Types } from 'mongoose';
import { HydratedDocument } from 'mongoose';
export type SlotDocument = HydratedDocument<Slot>;
export declare class Slot {
    choice_count: number;
    event_type: Types.ObjectId;
    start: Date;
    end: Date;
    color: string;
}
export declare const SlotSchema: import("mongoose").Schema<Slot, import("mongoose").Model<Slot, any, any, any, any, any, Slot>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Slot, import("mongoose").Document<unknown, {}, Slot, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Slot & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    choice_count?: import("mongoose").SchemaDefinitionProperty<number, Slot, import("mongoose").Document<unknown, {}, Slot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Slot & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    event_type?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Slot, import("mongoose").Document<unknown, {}, Slot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Slot & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    start?: import("mongoose").SchemaDefinitionProperty<Date, Slot, import("mongoose").Document<unknown, {}, Slot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Slot & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    end?: import("mongoose").SchemaDefinitionProperty<Date, Slot, import("mongoose").Document<unknown, {}, Slot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Slot & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    color?: import("mongoose").SchemaDefinitionProperty<string, Slot, import("mongoose").Document<unknown, {}, Slot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Slot & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Slot>;
