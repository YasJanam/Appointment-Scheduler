const { Router } = require('express');
const {check} = require ('express-validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const { getInvitations,getMyInvitations, 
    createInvitation, sendInvites,
    deleteInvitation,
    unseen_count , seen, 
    getMyInvitationsWithMoreDetails
} = require('../controllers/invitations');
const { validator } = require('../middlewares/validator');
const { isDate } = require('../helpers/isDate');

const router = Router();

router.use(validatorJWT);


router.get('/',validatorJWT,getInvitations)
router.get('/mine',validatorJWT,getMyInvitations)
router.get('/mine/with-details',validatorJWT,getMyInvitationsWithMoreDetails)

router.post('/',validatorJWT,createInvitation)
router.post('/send',validatorJWT,sendInvites)

router.get('/unseen-count',validatorJWT,unseen_count)
router.patch('/seen',validatorJWT,seen)

router.delete('/:id',validatorJWT,deleteInvitation)


module.exports = router;