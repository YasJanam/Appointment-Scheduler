const { response } = require('express');
const Slot = require('../models/Slot');
const { body } = require('express-validator');
const User = require('../models/User');
const Voter = require('../models/Voter');



const createVoter = async (req, res = response) => {
    const {slot,user} = req.body;
    //const voter = new Voter(req.body);
    try {
        const newslot = await Slot.findById(slot);
        const newuser = await User.findById(user);
        const voter = new Voter({
            slot:newslot._id,
            user:newuser._id
        })

        const savedObj = await voter.save()
      
        console.log(savedObj);
        return res.status(201).json({
            ok: true,
            voter: savedObj
        })

    } catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Error in generate voter '
            }
        )

    }
}


module.exports = {createVoter}