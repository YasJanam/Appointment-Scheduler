import { Types } from 'mongoose';
import { HydratedDocument } from 'mongoose';
export type RuleDocument = HydratedDocument<Rule>;
export declare class Rule {
    timezone: string;
    start: String;
    event_type: Types.ObjectId;
    duration: number;
    day_of_week: number;
}
export declare const RuleSchema: import("mongoose").Schema<Rule, import("mongoose").Model<Rule, any, any, any, any, any, Rule>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Rule, import("mongoose").Document<unknown, {}, Rule, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    timezone?: import("mongoose").SchemaDefinitionProperty<string, Rule, import("mongoose").Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    start?: import("mongoose").SchemaDefinitionProperty<String, Rule, import("mongoose").Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    event_type?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Rule, import("mongoose").Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    duration?: import("mongoose").SchemaDefinitionProperty<number, Rule, import("mongoose").Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    day_of_week?: import("mongoose").SchemaDefinitionProperty<number, Rule, import("mongoose").Document<unknown, {}, Rule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Rule & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Rule>;
