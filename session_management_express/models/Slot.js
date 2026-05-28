const { Schema, model } = require('mongoose');



const SlotSchema = Schema({
    choice_count: {
        type: Number,
        require: false,
        default:1
    },
    event_type:{
        type:Schema.Types.ObjectId,
        ref:'EventType',
        require:false 
    },
    
    start: {
        type: Date,
        require: true
    },
    end: {
        type: Date,
        require: true
    },
    color:{
        type:String,
        default:'#3788d8',
        require:false
    },
},{timestams:true})


SlotSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;

});

module.exports = model('Slot', SlotSchema);