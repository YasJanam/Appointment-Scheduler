const { response } = require('express');
const EventType = require('../models/EventType');
const { body } = require('express-validator');
const { getMyEvents } = require('./events');
const { duration } = require('moment');
const Slot = require('../models/Slot');
const User = require('../models/User');
const Voter = require('../models/Voter');
const Event = require('../models/Event');
const Invitation = require('../models/Invitation');


const getEventTypes = async (req, res = response) => {

    const { user_id, type ,visibility} = req.query;

    const filters = {}
    

    if (user_id){
        const user = await User.findById(user_id);
        if(!user){
            return res.status(404).json({
                ok:false,
                msg:'owner not found!'
            })
        }
        filters.owner = user_id
    }

    if(type){
        filters.type = type
    }

    if(visibility){
        filters.visibility=visibility;
    }

    const event_types = await EventType.find(filters);
    

    return res.status(201).json({
        ok: true,
        msg: event_types
    })
}


const getEventTypeById = async(req,res) => {
    const id = req.params.id;
    try{
        const type = await EventType.findById(id);
        console.log(type)
        return res.status(201).json({
            ok:true,
            msg:type
        });
    }catch(error){
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Error in generate event-type '
            }
        )
    }
}

const createEventTypes = async (req, res = response) => {
    //const type = new EventType(req.body);
    const body = req.body;
    const uid = req.uid;
    try {
        //event.user = req.uid;
        body.owner = uid;

        //const body = req.body;
        
        const data = {
            owner:uid,
            title:body.title,
            duration:parseInt(body.duration),
            gap:parseInt(body.gap),
            location:body.location,
            visibility:body.visibility,
            description:body.description,

        }
        if(body.type){
            data.type=body.type
        }else{
            data.type = 'one_to_one';
        }

        const type = new EventType(data);
        //type.type = body.type;
        const savedType = await type.save()
        
       
        /*const userSocket = sockets.get(uid);
        if (userSocket) {
            userSocket.join(`event_type_${savedType._id}`);
        }*/
      
        console.log(savedType);
        return res.status(201).json({
            ok: true,
            event_type: savedType
        })

    } catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Error in generate event-type '
            }
        )

    }
}



const updateEventType = async (req, res) => {
   
    const eventId = req.params.id
    const uid = req.uid;
    try {
        const type = await EventType.findById(eventId);
        if (!type) {
            return res.status(404).json({
                ok: false,
                msg: 'Event not found!'
            })
        }
        

        if (type.owner.toString() !== uid ) {
            return res.status(401).json({
                ok: false,
                msg: 'You do not have privileges to edit this event'
            });
        }

        const body = req.body;
        const data = {
            title:body.title,
            duration:parseInt(body.duration),
            gap:parseInt(body.gap),
            location:body.location,
            visibility:body.visibility,
            description:body.description,

        }

        const updatedEventType = await EventType.findByIdAndUpdate(eventId,  data, { new: true });
        res.json({
            ok: true,
            event_type: updatedEventType
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }

}



const deleteEventType = async (req, res = response) => {

    const eventId = req.params.id
    const uid = req.uid;
    try {
        const event = await EventType.findById(eventId);
        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: 'Event not found'
            })
        }

        if (event.owner.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: 'You do not have privileges to edit this event'
            });
        }

        await Event.deleteMany({event_type:eventId})

        let slots = await Slot.find({event_type:eventId})
        slots = slots.map(s => s._id)

        await Voter.deleteMany({slot:{$in:slots}})

        await Slot.deleteMany({event_type:eventId})

        await Invitation.deleteMany({event_type:eventId})

        await EventType.findByIdAndDelete(eventId);


        /*const io = req.app.get('io');
        io.to(`event_type_${eventId}`).emit('delete_event_type')*/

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


const getMyEventTypes = async (req, res = response) => {

    const { type_of } = req.query;
    const uid = req.uid;

    const filters = {}
    filters.owner = uid
    
    if(type_of){
        filters.type = type_of
    }

    const events = await EventType.find(filters);
    const news = events.map((event) => ({
        id:event._id,
        owner:event.owner,
        start:event.start,
        end:event.end,
        location:event.location,
        description:event.description,
        gap:event.gap,
        duration:event.duration,
        visibility:event.visibility,
        title:event.title,
        type:event.type
    }))

    //console.log('get my event-types ...');

    return res.status(201).json({
        ok: true,
        msg: news
    })
}







const setTime = async(req,res) => {
    const uid = req.uid;
    const typeId = req.params.id;
    try{
        console.log('setting time')
        const type = await EventType.findById(typeId);
        if(!type){
            return res.status(404).json({
                ok:false,
                msg:'event-type not found!'
            })
        }

        const hasTime = (type.start&&type.end)? true:false

        const best = await Slot.findOne({event_type:typeId}).sort({choice_count:-1})
        console.log(best);

        if(!best){
            console.log('best slot not found!')
            return res.status(404).json({
                ok:false,
                msg:'slots not found!'
            })
        }

        if(hasTime){
            await Event.deleteMany({event_type:typeId,status:'pending'} )
        } 
         
      
        let slots = await Slot.find({event_type:typeId})
        const slotIds = slots.map(s => s._id)

        let voters = await Voter.find({ slot: { $in:slotIds } })

        let users = voters.map(v => v.user.toString())
        users = [...new Set(users)]
        //console.log(users)
        let ownrId = String(type.owner)
        users = users.filter(u => u !== ownrId)
        

        console.log(users)
        console.log(type.owner)
        
        const eventsNew = users.map(user => ({
            user:user,
            event_type:typeId,
            title:type.title,
            description:type.description,
            start:best.start,
            end:best.end,
            type:'group',

        }))

        eventsNew.push({
            manager:type.owner,
            event_type:typeId,
            title:type.title,
            description:type.description,
            start:best.start,
            end:best.end,
            type:'group',
        })

        await Event.insertMany(eventsNew)
        

        type.start = best.start;
        type.end = best.end;
        const savedType = await type.save()

        return res.status(200).json({
            ok:true,
            msg:savedType
        })

    }catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const changeVisibility = async(req,res) => {
    const typeId = req.params.id;
    try{
        const type = await EventType.findById(typeId)
        if(!type){
            return res.status(404).json({
                ok:false,
                msg:'event-type not found!'
            })
        }

        type.visibility = (type.visibility === 'public') ? 'private' : 'public';
        await type.save()
        /*if(type.visibility==='public'){
            type.visibility = 'private'
        }else{
            type.visibility
        }*/

        return res.status(200).json({
            ok:true,
            msg:'change visibility'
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
    getEventTypes,
    getEventTypeById,
    createEventTypes,
    updateEventType,
    deleteEventType,
    getMyEventTypes,

    setTime,
    changeVisibility,

}       