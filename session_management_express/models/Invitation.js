const { Schema, model } = require('mongoose');



const InvitationSchema = Schema({
    seen:{
        type:Boolean,
        require:false,
        default:false
    },
    receiver: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        require: true
    },

    event_type: {
        type: Schema.Types.ObjectId,
        ref: 'EventType',
        require: true
    },
    
},{timestams:true})


module.exports = model('Invitation', InvitationSchema);