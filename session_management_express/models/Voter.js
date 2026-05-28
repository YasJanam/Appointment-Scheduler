const { Schema, model } = require('mongoose');



const VoterSchema = Schema({
    slot:{
        type:Schema.Types.ObjectId,
        ref:'Slot',
        require:true 
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        require: true
    },
    
},{timestams:true})


VoterSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;

});

module.exports = model('Voter', VoterSchema);