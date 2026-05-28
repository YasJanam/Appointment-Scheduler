const { Schema, model } = require('mongoose');



const EventSchema = Schema({
    title: {
        type: String,
        require: true
    },
    start: {
        type: Date,
        require: true
    },
    end: {
        type: Date,
        require: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        require: false
    },
    manager:{
        type:Schema.Types.ObjectId,
        ref:'User',
        require:false
    },
    event_type:{
        type:Schema.Types.ObjectId,
        ref:'EventType',
        require:false 
    },
    color:{
        type:String,
        default:'#3788d8',
        require:false
    },
    manager_color:{
        type:String,
        default:'#3788d8',
        require:false
    },
    user_color:{
        type:String,
        default:'#3788d8',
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
    priority:{
        type: String,
        enum: {
            values: ['low', 'medium','high'],
            message: '{VALUE} is not a valid conversation type'
        },
        require:false,
        //default:'medium'
    },
    status:{
        type: String,
        enum: {
            values: ['pending','ongoing', 'completed','cancelled'],
            message: '{VALUE} is not a valid conversation type'
        },
        require:false ,
        default:'pending'
    },
    description: {
        type: String,
        require: false
    },
},{timestams:true})


EventSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;

});

module.exports = model('Event', EventSchema);