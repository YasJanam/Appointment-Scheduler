
const { Router } = require('express');
const {check} = require ('express-validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const { getEvents, createEvent, updateEvent, deleteEvent, getMyEvents } = require('../controllers/events');
const { validator } = require('../middlewares/validator');
const { isDate } = require('../helpers/isDate');

const router = Router();


router.use(validatorJWT);


router.get('/',validatorJWT, getEvents)
router.get('/mine',validatorJWT,getMyEvents)
router.post('/',validatorJWT, [
    check('title').not().isEmpty(),
    check('start').custom(isDate),
    check('end').custom(isDate),
    validatorJWT
], createEvent)
router.patch('/:id', validatorJWT, updateEvent)
router.delete('/:id', validatorJWT, deleteEvent)


module.exports = router;