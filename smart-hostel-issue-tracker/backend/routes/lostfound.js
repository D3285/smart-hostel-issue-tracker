const express = require('express');
const lostFoundController = require('../controllers/lostFoundController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, lostFoundController.createLostFoundItem);
router.get('/', authenticate, lostFoundController.getLostFoundItems);
router.post('/:id/claim', authenticate, lostFoundController.claimItem);
router.post('/:id/approve-claim', authenticate, authorize('management', 'admin'), lostFoundController.approveClaim);
router.delete('/:id', authenticate, lostFoundController.deleteItem);

module.exports = router;
