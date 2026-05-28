

const { Router } = require('express');
const { check } = require('express-validator')
const { createUser, loginUser, revalidationToken ,getUsers,
        getUserById,changeTimezone,
        updateMyInfos } = require('../controllers/auth');
const { validator } = require('../middlewares/validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const router = Router();




router.post('/new',
    [
        check('username').not().isEmpty(),
        check('password', 'Password must be at least 6 characters long').isLength({ min: 1 }),
        check('timezone'),
        validator
    ],
    createUser);

router.post('/', 
    [// middlewares
        check('username', 'username is required'),
        check('password', 'Password must be at least 6 characters long').isLength({ min: 1 }),
        validator
    ],
    loginUser);

router.patch('/:id/update-info',validatorJWT,updateMyInfos)

router.get('/renew',validatorJWT, revalidationToken);

router.get('/users',validatorJWT,getUsers);
router.get('/users/:id',validatorJWT,getUserById);


router.patch('/timezone',validatorJWT,changeTimezone);


module.exports = router;