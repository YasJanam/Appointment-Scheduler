const { Router } = require('express');
const {check} = require ('express-validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const { createVoter } = require('../controllers/voters');
const { validator } = require('../middlewares/validator');
const { isDate } = require('../helpers/isDate');

const router = Router();


router.use(validatorJWT);




router.post('/', validatorJWT,createVoter)



module.exports = router;