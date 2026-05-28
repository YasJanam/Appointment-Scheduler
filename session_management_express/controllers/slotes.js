const { response } = require('express');
const Slot = require('../models/Slot');
const { body } = require('express-validator');
const EventType = require('../models/EventType');
const Voter = require('../models/Voter');


const getSlots = async (req, res = response) => {

    const { event_type_id, start,end } = req.query;

    const filters = {}

    if (event_type_id){
        filters.event_type = event_type_id
    }

    if(start && end){
        filters.$or= [
            { start: { $gte: start, $lte: end } },
            { end: { $gte: start, $lte: end } },
            { $and: [{ start: { $lte: start } }, { end: { $gte: end } }] }
        ]
        
    }

    const slotes = await Slot.find(filters).sort({choice_count:-1});
 
    const newSlots = slotes.map(slot => ({
            id:slot._id,
            event_type:slot.event_type,
            start:slot.start,
            end:slot.end,
            choice_count:parseInt(slot.choice_count),
            color:slot.color
        })
    )

    return res.status(201).json({
        ok: true,
        msg: newSlots
    })
}



const createSlot = async (req, res = response) => {
    const slot = new Slot(req.body);
    try {
       
        const savedObj = await slot.save()
      
        console.log(savedObj);

        const io = req.app.get('io');
        io.to(`event_type_${savedObj.event_type.toString()}`).emit('create_slot', {
        slot: savedObj    
        });
        console.log('✅ emit create slot');
        

        
        return res.status(201).json({
            ok: true,
            slot: {
                id:savedObj._id,
                ...savedObj}
        })

    } catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Error in generate slot '
            }
        )

    }
}



const updateSlot = async (req, res = response) => {
    const eventId = req.params.id
    const uid = req.uid;
    try {
        const event = await Slot.findById(eventId);
        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: 'slot not found!'
            })
        }
        if(event.event_type){
            const type = await EventType.findById(event.event_type)
            if(type){
                if (type.owner !== uid) {
                    return res.status(401).json({
                        ok: false,
                        msg: 'You do not have privileges to edit this event'
                    });
                }
            }
        }
        

        const updatedObj = await Slot.findByIdAndUpdate(eventId,  req.body, { new: true });


        const io = req.app.get('io');
        if(io){
            io.emit('change_slot', {        
            slot: updateSlot    
            });
            console.log('✅ emit change slot');
        }


        res.json({
            ok: true,
            slot: updatedObj
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }

}


const deleteSlot = async (req, res) => {

    const slotId = req.params.id
    const uid = req.uid;
    try {
        const slot = await Slot.findById(slotId);
        if (!slot) {
            return res.status(404).json({
                ok: false,
                msg: 'slot not found'
            })
        }

        if(slot.event_type){
            const type = await EventType.findById(slot.event_type)
            if(type){
                if (type.owner.toString() !== uid.toString()) {
                    return res.status(401).json({
                        ok: false,
                        msg: 'You do not have privileges to edit this event'
                    });
                }
            }
        }

        const io = req.app.get('io')
        io.to(`event_type_${slot.event_type}`).emit('change_slot',{
            msg:'delete'
        })

        const count = await Voter.deleteMany({slot:slotId});
        console.log(count);

        const slo = await Slot.findByIdAndDelete(slotId);
        console.log(slo);

        return res.json({
            ok: true,
            deleted: true
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }

}



// =================================================================================

const vote_slot = async(req,res) => {
    const slotId = req.params.id
    const uid = req.uid
    try{
        const slot = await Slot.findById(slotId);
        if(!slot){
            return res.status(404).json({
                ok: false,
                msg:'slot not found'
            });        
        }
        const voterExist = await Voter.findOne({user:uid,slot:slotId})
        if(voterExist){
            return res.status(401).json({
                ok: false,
                msg:" شما قبلا این زمان را انتخاب کرده اید"
            });
        }

        const newVoter = new Voter({user:uid,slot:slotId})
        const savedVoter = await newVoter.save()

        console.log(savedVoter);
        console.log('vote slot!');

        slot.choice_count +=1;
        const savedSlot = await slot.save()

        const io = req.app.get('io');
        io.to(`event_type_${savedSlot.event_type.toString()}`).emit('change_slot');
        console.log('✅ emit change slot');
        

        return res.status(200).json({
            ok:true,
            msg:savedSlot
        })

    }catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }

}


const has_vote_slot = async(req,res) => {
    const slotId = req.params.id
    const uid = req.uid
    try{
        const slot = await Slot.findById(slotId)
        if(!slot){
            return res.status(404).json({
                ok:false,
                msg:'not found'
            })
        }

        const voter = await Voter.findOne({user:uid,slot:slotId})
        if(voter){
            return res.status(200).json({
                found:true,
                data:voter
            })
        }

        return res.status(404).json({
            found:false,
            data:null
        })

    }catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}



const revoke = async(req,res) => {
    const slotId = req.params.id
    const uid = req.uid
    try{
        const slot = await Slot.findById(slotId)

        const result = await Voter.deleteMany({
            user:uid,
            slot:slotId
        })


        console.log(result.deletedCount);

        
        
        if (result.deletedCount === 0) {
            return res.status(404).json({
                ok: false,
                msg: 'No votes found to delete'
            });
        }
        
        slot.choice_count -= 1
        await slot.save()

        const io = req.app.get('io');
        io.to(`event_type_${slot.event_type.toString()}`).emit('change_slot');
        console.log('✅ emit change slot');
        
        return res.status(200).json({
            ok:true,
            msg:slot
        })

    }catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}




module.exports = {
    // --- CRUD ---
    getSlots,
    createSlot,
    updateSlot,
    deleteSlot,

    // --- logic ---
    vote_slot,
    has_vote_slot,
    revoke,

   
}       