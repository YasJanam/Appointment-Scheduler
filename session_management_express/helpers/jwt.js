const jwt = require('jsonwebtoken');

const JWT_SECRET = 'my_secret_key_for_jwt_2024';

const generateJWT = (uid, username) => {

    return new Promise((resolve, reject) => {
        const payload = { uid, username };
        jwt.sign(payload, JWT_SECRET, {
            expiresIn: '2h'
        }, (err, token) => {
            if (err) {
                console.error(err)
                reject('Could not generate the token ')    
            }
            resolve(token)
        })
    })
}

module.exports = {
    generateJWT
}