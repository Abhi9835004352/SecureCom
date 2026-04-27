const router = require('express').Router();
const auth   = require('../middlewares/authMiddleware');
const admin  = require('../middlewares/adminMiddleware');
const ctrl   = require('../controllers/electionController');

router.get('/',           ctrl.getElections);
router.post('/',    auth, admin, ctrl.createElection);
router.patch('/:id', auth, admin, ctrl.updateStatus);
module.exports = router;