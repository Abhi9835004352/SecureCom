const router   = require('express').Router();
const auth     = require('../middlewares/authMiddleware');
const { castVote, getResults } = require('../controllers/voteController');

router.post('/cast',              auth, castVote);
router.get('/results/:election_id',     getResults);
module.exports = router;