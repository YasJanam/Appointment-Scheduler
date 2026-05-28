const { response } = require('express');
const { body } = require('express-validator');
const Invitation = require('../models/Invitation');
const EventType = require('../models/EventType');
const User = require('../models/User');
const { duration } = require('moment');


const getMyInvitations = async(req,res) => {
    const uid = req.uid;
    const {event_type} = req.query;
    try{
        const filters = {}
        if(event_type){
            filters.event_type = event_type
        }
        
        filters.receiver = uid
        const invits = await Invitation.find(filters);
        let invitations = []

        invits.forEach(invit => {
            invitations.push({
                id:invit._id,
                ...invit
            })
        });
        
        return res.status(201).json({
            ok:true,
            msg:invitations,
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}



const getMyInvitationsWithMoreDetails = async(req,res) => {
    const uid = req.uid;
    const {event_type} = req.query;
    try{
        const filters = {}
        if(event_type){
            filters.event_type = event_type
        }
        
        filters.receiver = uid
        const invits = await Invitation.find(filters).sort({_id:-1});
        let invitations = []



        for(const inv of invits){
            let event_type = await EventType.findById(inv.event_type);
            if(!event_type){
                continue;
            }

            let sender = await User.findById(event_type.owner)
            if(!sender){
                continue;
            }

            invitations.push({
                id:inv._id,
                receiver:inv.receiver,
                seen:inv.seen,

                event_type:event_type._id,
                title:event_type.title,
                description:event_type.description,
                owner:event_type.owner,
                duration:event_type.duration,
                type:event_type.type,

                sender_username:sender.username,
                sender_first_name:sender.first_name,
                sender_last_name:sender.last_name
            })
        }

        /*const invits = await Invitation.find(filters)
            .populate({
                path: 'event_type',
                populate: { path: 'owner' }
            });


        const invitations = invits.map(inv => ({
            id: inv._id,
            receiver: inv.receiver,
            seen: inv.seen,
            event_type: inv.event_type._id,
            title: inv.event_type.title,
            description: inv.event_type.description,
            owner: inv.event_type.owner._id,
            duration: inv.event_type.duration,
            type: inv.event_type.type,
            sender_username: inv.event_type.owner.username,
            sender_first_name: inv.event_type.owner.first_name,
            sender_last_name: inv.event_type.owner.last_name
        }));*/
        
        return res.status(201).json({
            ok:true,
            msg:invitations,
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const getInvitations = async(req,res) => {
    const {event_type,receiver} = req.query;
    try{
        const filters = {}
        if(event_type){
            const type = await EventType.findById(event_type);
            if(!type){
                console.log('GET-INVITATIONS-API => event-type not found!');
                return res.status(404).json({
                    ok:false,
                    msg:'event type not found!'
                })
            }
            filters.event_type = event_type
        }

        if(receiver){
            const user = await User.findById(receiver);
            if(!user){
                console.log('GET-INVITATIONS-API => receiver not found!');
                return res.status(404).json({
                    ok:false,
                    msg:'receiver not found!'
                })
            }
            filters.receiver = receiver
        }
        
        
        const invits = await Invitation.find(filters);
        let invitations = []

        invits.forEach(invit => {
            invitations.push({
                id:invit._id,
                ...invit
            })
        });
        
        return res.status(201).json({
            ok:true,
            msg:invitations,
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const createInvitation = async(req,res) => {
    const uid = req.uid;
    try{
        const {event_type,receiver} = req.body;
        
        const type = await EventType.findById(event_type)
        if(!type){
            return res.status(404).json({
                ok:false,
                msg:'event-type not found!'
            })
        }

        const recei = await User.findById(receiver)
        if(!recei){
            return res.status(404).json({
                ok:false,
                msg:'receiver not found!'
            })
        } 

        const body = {
            receiver:recei._id,
            event_type:type._id
        }
        const invit = new Invitation(body)
        const savedInvit = await invit.save();

        console.log(savedInvit);

        return res.status(201).json({
            ok:true,
            msg:savedInvit
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const deleteInvitation = async(req,res) => {
    const inviteId = req.params.id;
    try{
        const invite = await Invitation.findById(inviteId);
        if(!invite){
            console.log('DELETE-INVITATION-API => invite not found ')
            return res.status(404).json({
                ok:false,
                msg:'invite not found'
            })
        }

        await Invitation.findByIdAndDelete(inviteId);

        return res.status(200).json({
            ok:true,
            msg:'invitation deleted!'
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const unseen_count = async(req,res) => {
    const uid = req.uid;
    try{

        const unseens = await Invitation.countDocuments({receiver:uid,seen:false})
        

        return res.status(201).json({
            ok:true,
            count:unseens
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}



const seen = async(req,res) => {
    const uid = req.uid;
    try{
        const unseens = await Invitation.updateMany(
            {receiver:uid,seen:false},
            {$set:{seen:true}}
        );

        console.log('seen invites ....')

        /*unseens.forEach(uns => {
            uns.seen = true;
            uns.save()
        })*/

        return res.status(200).json({
            ok:true,
            msg:'invitations updated!'
        })
    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const sendInvites = async(req,res) => {
    const uid = req.uid;
    try{
        const {user_ids,event_type} = req.body;

        const users = await User.find({ _id: { $in: user_ids } });
        if(users.length!==user_ids.length){
             return res.status(404).json({
                    ok:false,
                    msg:`user by id = ${id} not found`
                })
        }

        const type = await EventType.findById(event_type);
        if(!type){
            return res.status(404).json({
                ok:false,
                msg:'event-type not found!'
            })
        }

        const invites = user_ids.map(id => ({
            receiver:id,
            event_type:event_type
        }))
        await Invitation.insertMany(invites);

        const io = req.app.get('io');
        user_ids.forEach(id => {
            io.to(`user_${id}`).emit('send_invite');
        })
        

        return res.status(200).json({
            ok:true,
            msg:'invites send'
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


module.exports = {
    // --- crud ---
    getInvitations,
    getMyInvitations,
    getMyInvitationsWithMoreDetails,
    createInvitation,
    deleteInvitation,

    // ---apis ---
    sendInvites,
    unseen_count,
    seen,
}