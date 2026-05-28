import { HydratedDocument } from 'mongoose';
import { Types } from 'mongoose';
export type VoterDocument = HydratedDocument<Voter>;
export declare class Voter {
    slot: Types.ObjectId;
    user: Types.ObjectId;
}
export declare const VoterSchema: import("mongoose").Schema<Voter, import("mongoose").Model<Voter, any, any, any, any, any, Voter>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Voter, import("mongoose").Document<unknown, {}, Voter, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    slot?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Voter, import("mongoose").Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    user?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Voter, import("mongoose").Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Voter>;
