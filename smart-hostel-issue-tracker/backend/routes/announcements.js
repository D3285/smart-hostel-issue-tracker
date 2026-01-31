const express = require('express');
const announcementController = require('../controllers/announcementController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, authorize('management', 'admin'), announcementController.createAnnouncement);
router.get('/', authenticate, announcementController.getAnnouncements);
router.patch('/:id', authenticate, authorize('management', 'admin'), announcementController.updateAnnouncement);
router.delete('/:id', authenticate, authorize('management', 'admin'), announcementController.deleteAnnouncement);

module.exports = router;
