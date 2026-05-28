const { Schema, model } = require('mongoose');



const RuleSchema = Schema({
    timezone: {
        type: String,
        require: true
    },
    start: {
        type: String,
        require: true
    },
    event_type: {
        type: Schema.Types.ObjectId,
        ref: 'EventType',
        require: true
    },
    duration:{
        type:Number,
        require:true,
        default:60
    },
    day_of_week:{
        type:Number,
        require:true,
        default:1
    }
   
},{timestams:true})

/*
RuleSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;

});
*/

module.exports = model('Rule', RuleSchema);