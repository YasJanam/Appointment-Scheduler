import { Types } from 'mongoose';
import { HydratedDocument } from 'mongoose';
export type InvitationDocument = HydratedDocument<Invitation>;
export declare class Invitation {
    seen: boolean;
    receiver: Types.ObjectId;
    event_type: Types.ObjectId;
}
export declare const InvitationSchema: import("mongoose").Schema<Invitation, import("mongoose").Model<Invitation, any, any, any, any, any, Invitation>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Invitation, import("mongoose").Document<unknown, {}, Invitation, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Invitation & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    seen?: import("mongoose").SchemaDefinitionProperty<boolean, Invitation, import("mongoose").Document<unknown, {}, Invitation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Invitation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    receiver?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Invitation, import("mongoose").Document<unknown, {}, Invitation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Invitation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    event_type?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Invitation, import("mongoose").Document<unknown, {}, Invitation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Invitation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Invitation>;
