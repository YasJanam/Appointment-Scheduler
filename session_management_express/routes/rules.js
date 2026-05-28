const { Router } = require('express');
const {check} = require ('express-validator');
const { validatorJWT } = require('../middlewares/validator-jwt');
const { getRules,createRule,deleteRule,updateRule } = require('../controllers/rules');
const { validator } = require('../middlewares/validator');
const { isDate } = require('../helpers/isDate');

const router = Router();

router.use(validatorJWT);


router.get('/',validatorJWT,getRules)
router.post('/',validatorJWT,createRule)
router.patch('/:id',validatorJWT,updateRule)
router.delete('/:id',validatorJWT,deleteRule)


module.exports = router;