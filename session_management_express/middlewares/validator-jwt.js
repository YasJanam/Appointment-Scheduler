const { response } = require('express');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'my_secret_key_for_jwt_2024';

const validatorJWT = (req, res = response, next) => {
    //console.log('token validation ')
    const token = req.header('x-token');
    //console.log(token)
    if (!token) {
        return res.status(401).json({
            ok: false,
            msg: 'There is no token in the validation'
        })
    }

    try {
        const {uid, username} = jwt.verify(
            token,
            JWT_SECRET
        );
        //console.log(uid);
        //console.log(username);

        req.uid =  uid;
        req.username =  username;

    } catch  (error) {
        console.error(error);
        return res.status(401).json({
            ok: false,
            msg: 'token no valid'
        })

    }
    next();
}

module.exports = {
    validatorJWT
}
