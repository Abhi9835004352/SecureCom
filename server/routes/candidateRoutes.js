const router = require('express').Router();
const auth   = require('../middlewares/authMiddleware');
const admin  = require('../middlewares/adminMiddleware');
const ctrl   = require('../controllers/candidateController');

router.get('/:election_id',   ctrl.getCandidates);
router.post('/',        auth, admin, ctrl.addCandidate);
router.delete('/:id',   auth, admin, ctrl.deleteCandidate);
module.exports = router;