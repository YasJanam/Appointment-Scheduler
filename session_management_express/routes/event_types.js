
const { Router } = require('express');
const {check} = require ('express-validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const { getEventTypes,getEventTypeById,
     createEventTypes, updateEventType,
      deleteEventType, getMyEventTypes,
      changeVisibility,setTime } = require('../controllers/event_types');
      
const { validator } = require('../middlewares/validator');
const { isDate } = require('../helpers/isDate');

const router = Router();

router.use(validatorJWT);


router.get('/', getEventTypes)
router.get('/mine',validatorJWT,getMyEventTypes)

router.get('/:id',validatorJWT, getEventTypeById)

router.post('/',validatorJWT, createEventTypes)
router.patch('/:id', validatorJWT, updateEventType)
router.delete('/:id', validatorJWT, deleteEventType)

router.patch('/:id/set-time',validatorJWT,setTime)
router.patch('/:id/change-visibility',validatorJWT,changeVisibility)

module.exports = router;