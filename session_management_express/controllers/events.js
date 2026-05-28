const { response } = require('express');
const Event = require('../models/Event');
const { body } = require('express-validator');
const User = require('../models/User');
const EventType = require('../models/EventType');


const getEvents = async (req, res = response) => {

    const { user_id, start,end, event_type } = req.query;

    const filters = {}
    const conditions = [];

    if (user_id){
        conditions.push({
            $or: [
                { user: user_id },
                { manager: user_id }
            ]
        });
    }


    if(start && end){
        conditions.push({
        $or: [
            { start: { $gte: start, $lte: end } },
            { end: { $gte: start, $lte: end } },
            { $and: [{ start: { $lte: start } }, { end: { $gte: end } }] }
        ]
        });
    }

    if (conditions.length > 0) {
        filters.$and = conditions;
    }

    if(event_type){
        filters.event_type = event_type;
    }
    

    const events = await Event.find(filters);

    const newevents = events.map(event => ({
        id: event._id,          
        _id: event._id,         
        title: event.title,
        start: event.start,
        end: event.end,
        priority: event.priority ,
        status: event.status ,
        type: event.type ,
        user: event.user,
        manager: event.manager
    }))

    return res.status(201).json({
        ok: true,
        msg: newevents
    })
}



const createEvent = async (req, res = response) => {
    //const event = new Event(req.body);
    const {title,start,end,manager,user,priority,status,type,event_type} = req.body;
    try {
        //event.user = req.uid;
        let body = {title:title,start:start,end:end}

        if(user){
            const user_ = await User.findById(user);
            if(!user_){
                return res.status(404).json({
                    ok:false,
                    msg:'user not found'
                })
            }
            body.user = user_._id
        }

        if(manager){
            console.log('manager')
            const manager_ = await User.findById(manager);
            if(!manager_){
                return res.status(404).json({
                    ok:false,
                    msg:'manager not found'
                })
            }
            body.manager = manager//manager_._id
        }
        if(priority)
            body.priority = priority;
        if(status)
            body.status = status;
        if(type)
            body.type = type

        if(event_type){
            const eventType = await EventType.findById(event_type);
            if(!eventType){
                return res.status(404).json({
                    ok:false,
                    msg:'event-type not found'
                })
            }
            body.event_type = eventType._id;
        }

        const event_sample = await Event.findOne({
            event_type:event_type,
            $or:[
                {start:{$gte:body.start,$lte:body.end}},
                {end:{$gte:body.start,$lte:body.end}},
                {$and:[
                    {start:{$lte:body.start}},
                    {end:{$gte:body.end}}
                ]}
            ]
        })

        if(event_sample){
            return res.status(500).json({
                ok:false,
                msg:'این زمان قبلا اخذ شده است!'
            })
        }

        const event = new Event(body);
       
    
        const savedEvent = await event.save()

        if(savedEvent.event_type){
            const io = req.app.get('io');
            io.to(`event_type_${savedEvent.event_type.toString()}`).emit('create_event', {
            //.to(`event_type_${savedEvent.event_type.toString()}`)          
            event: savedEvent    
            });

            console.log({
                event_type: event_type,          
                event: savedEvent   
            })
            console.log('✅ emit create_event');
            console.log(`room : event_type_${savedEvent.event_type}`);
        }
        
        
        
        
      
        console.log(savedEvent);
        return res.status(201).json({
            ok: true,
            event: savedEvent
        })
    } catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Error in generate event '
            }
        )

    }
}


const updateEvent = async (req, res = response) => {
    const eventId = req.params.id
    const uid = req.uid;
    try {
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: 'Event not found!'
            })
        }

        let condition = false;
        let role = null;

        if (event.user && event.user.toString() === uid) {
            condition = true;
            role = 'user';
        }

        if (event.manager && event.manager.toString() === uid) {
            condition = true;
            role = 'manager';  
        }
            

        if (!condition) {
            console.log('You do not have privileges to edit this event');
            return res.status(401).json({
                ok: false,
                msg: 'You do not have privileges to edit this event'
            });
        }


        let body = {}
        if(req.body.title)
            body.title = req.body.title


        if(req.body.priority){
            body.priority = req.body.priority
            let color = '';
            switch(body.priority){
                case 'high':
                    color = 'red'
                    break
                case 'medium':
                    color = '#54e12ae9'
                    break
                case 'low':
                    color ='#faff00ff'
                    break
            }

            /*if(color !== ''){
                if(role === 'user'){
                    body.user_color = color
                    
                }
                else if(role === 'manager'){
                    body.manager_color = color
                }   
            }*/

            if (event.user?.toString() === uid) {
                body.user_color = color;
            }
         
            if (event.manager?.toString() === uid) {
                body.manager_color = color;
            }
         
        }
            

        if(req.body.status){
            body.status = req.body.status
            if(body.status === 'cancelled' || body.status === 'completed'){
                body.color = '#b3b3b3ff'
            }
        }
            

        if(req.body.description) {
            body.description = req.body.description
        }
        

        if(req.body.start && req.body.end){
            body.start = req.body.start;
            body.end = req.body.end;
        }

        const updatedEvent = await Event.findByIdAndUpdate(eventId, body, { new: true });

        if(updatedEvent.event_type){
            const io = req.app.get('io');
            io.to(`event_type_${updatedEvent.event_type.toString()}`).emit('change_event',{
                msg:'update'
            });

            console.log('✅ emit change_event');
            console.log(`room : event_type_${updatedEvent.event_type}`);
        }

        console.log('event updated !');
        console.log(updatedEvent);

        res.json({
            ok: true,
            event: updatedEvent
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }

}


const deleteEvent = async (req, res = response) => {

    const eventId = req.params.id
    const uid = req.uid;
    try {
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: 'Event not found'
            })
        }

        let condition = false;

        if(event.user)
            condition = condition || (event.user.toString() === uid)
        if(event.manager)
            condition = condition || (event.manager.toString() === uid)

        if (!condition) {
            console.log('You do not have privileges to edit this event');
            return res.status(401).json({
                ok: false,
                msg: 'You do not have privileges to edit this event'
            });
        }

        let eventType = '';
        if(event.event_type){
            eventType = event.event_type.toString();
        }

        await Event.findByIdAndDelete(eventId);
        console.log('event deleted');

        
        if(eventType!==''){
            const io = req.app.get('io');
            io.to(`event_type_${eventType}`).emit('change_event',{
                msg:'delete'
            });

            console.log('✅ emit change_event');
            console.log(`room : event_type_${eventType}`);
        }
        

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


const getMyEvents = async (req, res = response) => {

    const { start,end } = req.query;
    const uid = req.uid;

    const filters = {}
    const conditions = [];

    
    conditions.push({
        $or: [
            { user: uid },
            { manager: uid }
        ]
    });
    

    if(start && end){
        conditions.push({
        $or: [
            { start: { $gte: start, $lte: end } },
            { end: { $gte: start, $lte: end } },
            { $and: [{ start: { $lte: start } }, { end: { $gte: end } }] }
        ]
        });
    }

    if (conditions.length > 0) {
        filters.$and = conditions;
    }

    const events = await Event.find(filters)
    //.populate('user','username first_name last_name')
    //.populate('manager','username first_name last_name');

    let myEvents = []
    for(const event of events){
        let role = 'user';
        
        if(event.user&&event.user.toString()===uid)
            role = 'user'
        else if(event.manager&&event.manager.toString()===uid)
            role = 'manager'
        
        //console.log(`role is ${role}`)

        //console.log(`user_id_${event.user}`)
        //console.log(`manager_id_${event.manager}`)

        let user_ = null;
        let manager_ = null;

        if(event.user&&event.user!=='undefined'){
            let id = event.user
            user_ = await User.findById(id)
        }
        if(event.manager&&event.manager!=='undefined'){
            let id = event.manager
            manager_ = await User.findById(id)
        }

        let event_type_ = null
        if(event.event_type){
            event_type_ = await EventType.findById(event.event_type)
        }

        const roleColors = {
            manager: event.manager_color,  
            user: event.user_color    
        };

        myEvents.push({
            id:event._id,
            title:event.title,
            user:event.user,
            manager:event.manager ,
            start:event.start,
            end:event.end,
            event_type:event.event_type,
            type:event.type,
            status:event.status,
            priority:event.priority,
            description:event.description,
            color:roleColors[role],
            my_role:role,
            userFullInfo: user_ ? {
               _id: user_._id,
                username: user_.username,
                first_name:user_.first_name,
                last_name:user_.last_name
            } : null,
            managerFullInfo: manager_ ? {
                _id: manager_._id,
                username: manager_.username,
                first_name:manager_.first_name,
                last_name:manager_.last_name
            } : null,

            eventTypeFullInfo: event_type_? {
                _id:event_type_._id,
                title:event_type_.title,
                owner : event_type_.owner,
                description : event_type_.description,
                type : event_type_.type
            } : null
        })

        /*console.log({
            id:event._id,
            title:event.title,
            user:event.user,
            manager:event.manager ,
            start:event.start,
            end:event.end,
            event_type:event.event_type,
            status:event.status,
            priority:event.priority,
            description:event.description,
            color:roleColors[role],
            my_role:role
        })*/
    }


    return res.status(201).json({
        ok: true,
        msg: myEvents
    })
}



module.exports = {
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    getMyEvents,
}       