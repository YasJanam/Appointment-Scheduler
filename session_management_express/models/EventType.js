const { Schema, model } = require('mongoose');



const EventTypeSchema = Schema({
    title: {
        type: String,
        require: true
    },
    duration: {
        type: Number,
        require: true,
        default:60
    },
    gap: {
        type: Number,
        require: true,
        default:15
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        require: false
    },
    
    location:{
        type:String,
        require:false
    },
    type: {
        type: String,
        enum: {
            values: ['one_to_one', 'group'],
            message: '{VALUE} is not a valid conversation type' 
        },
        default: 'one_to_one',
        require:false
    },
    visibility: {
        type: String,
        enum: {
            values: ['public', 'private'],
            message: '{VALUE} is not a valid conversation type' 
        },
        default: 'public',
        require:false
    },
    start: {
        type: Date,
        require: false
    },
    end: {
        type: Date,
        require: false
    },
    description: {
        type: String,
        require: false
    },
},{timestams:true})

EventTypeSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;

});

module.exports = model('EventType', EventTypeSchema);