
const { Router } = require('express');
const {check} = require ('express-validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const { getSlots, createSlot, updateSlot, deleteSlot, vote_slot,has_vote_slot,revoke } = require('../controllers/slotes');
const { validator } = require('../middlewares/validator');
const { isDate } = require('../helpers/isDate');

const router = Router();


router.use(validatorJWT);


router.get('/', getSlots)
router.post('/', validatorJWT,createSlot)
router.patch('/:id', validatorJWT, updateSlot)
router.delete('/:id', validatorJWT, deleteSlot)

router.get('/:id/has-voted',validatorJWT,has_vote_slot)
router.patch('/:id/vote',validatorJWT,vote_slot)
router.post('/:id/revoke',validatorJWT,revoke)



module.exports = router;