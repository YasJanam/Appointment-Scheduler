const { response } = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs/dist/bcrypt');
const { generateJWT } = require('../helpers/jwt');

const createUser = async (req, res = response) => {
    const { username, password,timezone, first_name,last_name,email } = req.body
    try {
      
        let user = await User.findOne({ username: username })
        if (user) {
            console.error('error: username already  existe');
            return res.status(400).json({
                ok: false,
                msg: 'username already existe in Data Base'
            }
            )
        }
        user = new User(req.body)
       
        const salt = bcrypt.genSaltSync();
        user.password = bcrypt.hashSync(password, salt);

        await user.save();

        // Generate jwt
        //const token = await generateJWT(user.id, user.username);

        return res.status(201).json({
            ok: true,
            uid: user.id,
            username: user.username,
            //token,
            msg: 'new register!!',
        })
    } catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Internal server ERRROR'
            }
        )
    }
}




const loginUser = async (req, res = response) => {
    const { username, password } = req.body

    try {
        let user = await User.findOne({ username: username })
        if (!user) {
            console.error(' user with that username not found');
            return res.status(400).json({
                ok: false,
                msg: ' user with that username not found'
            }
            )
        }

        // confirm passwords
        const validPassword = bcrypt.compareSync(password, user.password);
        if (!validPassword) {
            console.error('password not valid');
            return res.status(400).json({
                ok: false,
                msg: ' password is invalid'
            }
            )
        }

        // Generate jwt
        const token = await generateJWT(user.id, user.username);
        //console.log('success login');

        return res.status(201).json({
            ok: true,
            uid: user._id,
            username: user.username,
            timezone:user.timezone,
            token,
            msg: 'success Login',
        })
    } catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Internal server ERRROR'
            }
        )
    }
}

const updateMyInfos = async(req,res) => {
    const uid = req.uid;
    try{
        const {first_name,last_name,email} = req.body;
        const user = await User.findByIdAndUpdate(uid,{first_name,last_name,email},{new:true});

        return res.status(201).json({
            ok:true,
            msg:user
        })
    }catch (error) {
        console.error(error);
        res.status(500).json(
            {
                ok: false,
                msg: 'Internal server ERRROR'
            }
        )
    }
}

const revalidationToken = async (req, res = response) => {
    const { uid, name } = req;

    const newToken = await generateJWT(uid, name);
    console.log(newToken)


    res.json({
        ok: true,
        uid: uid,
        username: username,
        token: newToken,

    })
}



const getUsers = async(req,res) => {
    try{
        const users = await User.find();

        const newList = users.map((user) => ({
            id:user._id,
            username:user.username,
            timezone:user.timezone,
            first_name:user.first_name,
            last_name:user.last_name,
            email:user.email
        }))

        return res.status(201).json({
            ok:true,
            msg:newList
        })

    }catch(error){
        console.error('error ,users not found');
        return res.status(500).json({
            ok:false,
            msg:'getUsers Error'
        })
    }   
}


const getUserById = async(req,res) => {
    const id = req.params.id;
    try{
        const user = await User.findById(id);

        return res.status(201).json({
            ok:true,
            msg:{
                id:user._id,
                username:user.username,
                first_name:user.first_name,
                last_name:user.last_name,
                email:user.email
            }
        })

    }catch(error){
        console.error('error ,users not found');
        return res.status(500).json({
            ok:false,
            msg:'getUsers Error'
        })
    }   
}



const changeTimezone = async(req,res) => {
    const uid = req.uid;
    const timezone = req.body.timezone;
    try{
        const user = await User.findById(uid);
        if(!user){
            return res.status(404).json({ error: 'User not found' });
        }

        user.timezone = timezone;
        await user.save();

        const io = req.app.get('io');
        io.to(`user_${uid}`).emit('change_timezone',{
            timezone:timezone
        });

        console.log({
                id:user._id,
                username:user.username,
                timezone:user.timezone
            });

        return res.status(200).json({
            ok:true,
            msg:{
                id:user._id,
                username:user.username,
                timezone:user.timezone
            }
        })

    }catch(error){
      console.error('error ,change-timezone');
        return res.status(500).json({
            ok:false,
            msg:'change-timezone Error'
        })  
    }
}


module.exports = {
    createUser,
    loginUser,
    revalidationToken,
    updateMyInfos,

    getUsers,
    getUserById,
    changeTimezone,
}