const express = require('express');
const issueController = require('../controllers/issueController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, issueController.createIssue);
router.get('/', authenticate, issueController.getIssues);
router.get('/:id', authenticate, issueController.getIssueById);
router.patch('/:id/status', authenticate, issueController.updateIssueStatus);
router.post('/:id/assign', authenticate, authorize('management', 'caretaker', 'admin'), issueController.assignIssue);
router.post('/:id/remarks', authenticate, authorize('management', 'caretaker', 'admin'), issueController.addRemark);
router.post('/:id/comments', authenticate, issueController.addComment);
router.post('/:id/reactions', authenticate, issueController.addReaction);

module.exports = router;
