const { response } = require('express');
const EventType = require('../models/EventType')
const Rule = require('../models/Rule');
const { body } = require('express-validator');
const { duration } = require('moment');


const getRules = async(req,res) => {
    const uid = req.uid;
    try{
        const {event_type} = req.query;
        const type = await EventType.findById(event_type)

        const filters = {}

        if(type){
            filters.event_type = event_type
        }

        const rules = await Rule.find(filters);
        const newRules = rules.map(rule => ({
            id:rule._id,
            start:rule.start,
            duration:rule.duration,
            day_of_week:rule.day_of_week,
            event_type:rule.event_type,
            timezone:rule.timezone
        }))

        return res.status(201).json({
            ok:true,
            msg:newRules
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const createRule = async(req,res) => {
    const uid = req.uid;
    try{
        const {event_type,day_of_week,start,timezone,duration} = req.body;

        const type = await EventType.findById(event_type);
        if(!type){
            return res.status(404).json({
                ok:false,
                msg:'event-type not found!'
            })
        }

        const body ={
            event_type:event_type,
            day_of_week:parseInt(day_of_week),
            start:start,
            timezone:timezone,
            duration:parseInt(duration)
        }

        const rule = new Rule(body);
        const savedRule = await rule.save()

        console.log(body)
        console.log(savedRule)

        /*const io = req.app.get('io');
        io.to(`event_type_${savedRule.event_type.toString()}`).emit('crud_rule');
        console.log('emit rule-crud !');*/
        

        console.log(savedRule);

        return res.status(201).json({
            ok:true,
            msg:savedRule
        })
    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }
}


const updateRule = async(req,res) => {
    const ruleId = req.params.id;
    const uid = req.uid;
    try{
        const rule = await Rule.findById(ruleId);
        if(!rule){
            return res.status(404).json({
                ok:false,
                msg:'rule not found!'
            })
        }
        const {timezone,start,duration} = req.body;
        const durationNum = parseInt(duration);
        const body = {
            timezone:timezone,
            start:start,
            duration:durationNum
        }
        const updatedRule = await Rule.findByIdAndUpdate(ruleId,body,{ new: true });

        /*const io = req.app.get('io');
        io.to(`event_type_${updatedRule.event_type.toString()}`).emit('crud_rule');
        console.log('emit rule-crud !');*/
        

        console.log(updatedRule);
        
        return res.status(201).json({
            ok:true,
            msg:updatedRule
        })

    }catch(error){
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error, Internal Server Error'
        })
    }

}


const deleteRule = async(req,res) => {
    const ruleId = req.params.id;
    try{
        const rule = await Rule.findById(ruleId);
        if(!rule){
            return res.status(404).json({
                ok:false,
                msg:'rule not found!'
            })
        }

        await Rule.findByIdAndDelete(ruleId);

        /*const io = req.app.get('io');
        io.to(`event_type_${rule.event_type.toString()}`).emit('crud_rule');
        console.log('emit rule-crud !');*/
       

        console.log('rule deleted');

        return res.status(200).json({
            ok:true,
            msg:'rule deleted!'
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
    getRules,
    createRule,
    deleteRule,
    updateRule
}