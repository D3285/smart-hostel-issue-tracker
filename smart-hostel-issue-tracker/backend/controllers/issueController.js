const Issue = require('../models/Issue');
const Hostel = require('../models/Hostel');

exports.createIssue = async (req, res) => {
  try {
    const { title, description, category, priority, visibility, block, room } = req.body;
    const reporter = req.user.id;
    
    const user = await require('../models/User').findById(reporter);
    const hostel = user.hostel;
    
    const issue = new Issue({
      title,
      description,
      category,
      priority: priority || 'medium',
      visibility: visibility || 'private',
      reporter,
      hostel,
      block: block || user.block,
      room: room || user.room,
      media: req.body.media || []
    });
    
    await issue.save();
    await issue.populate(['reporter', 'assignedTo']);
    
    res.status(201).json({
      message: 'Issue created successfully',
      issue
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating issue', error: error.message });
  }
};

exports.getIssues = async (req, res) => {
  try {
    const { status, category, priority, hostel, visibility } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;
    if (hostel) filter.hostel = hostel;
    
    if (req.user.role === 'student') {
      filter.$or = [
        { reporter: req.user.id },
        { visibility: 'public' }
      ];
    } else if (req.user.role === 'caretaker') {
      filter.hostel = (await require('../models/User').findById(req.user.id)).hostel;
    }
    
    const issues = await Issue.find(filter)
      .populate('reporter')
      .populate('assignedTo')
      .sort({ createdAt: -1 });
    
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching issues', error: error.message });
  }
};

exports.getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reporter')
      .populate('assignedTo')
      .populate('remarks.user')
      .populate('comments.user');
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching issue', error: error.message });
  }
};

exports.updateIssueStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    if (['management', 'caretaker', 'admin'].includes(req.user.role) || issue.reporter.toString() === req.user.id) {
      issue.status = status;
      if (status === 'resolved') {
        issue.resolvedAt = new Date();
      }
      await issue.save();
      await issue.populate('reporter assignedTo');
      res.json({ message: 'Issue status updated', issue });
    } else {
      res.status(403).json({ message: 'Not authorized' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating issue', error: error.message });
  }
};

exports.assignIssue = async (req, res) => {
  try {
    const { userId } = req.body;
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    if (!['management', 'caretaker', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    if (!issue.assignedTo.includes(userId)) {
      issue.assignedTo.push(userId);
      issue.status = 'assigned';
    }
    
    await issue.save();
    await issue.populate('reporter assignedTo');
    
    res.json({ message: 'Issue assigned', issue });
  } catch (error) {
    res.status(500).json({ message: 'Error assigning issue', error: error.message });
  }
};

exports.addRemark = async (req, res) => {
  try {
    const { text } = req.body;
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    issue.remarks.push({
      user: req.user.id,
      text
    });
    
    await issue.save();
    await issue.populate('remarks.user');
    
    res.json({ message: 'Remark added', issue });
  } catch (error) {
    res.status(500).json({ message: 'Error adding remark', error: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    if (issue.visibility === 'private' && 
        !['management', 'caretaker', 'admin'].includes(req.user.role) &&
        issue.reporter.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Cannot comment on private issue' });
    }
    
    issue.comments.push({
      user: req.user.id,
      text
    });
    
    await issue.save();
    await issue.populate('comments.user');
    
    res.json({ message: 'Comment added', issue });
  } catch (error) {
    res.status(500).json({ message: 'Error adding comment', error: error.message });
  }
};

exports.addReaction = async (req, res) => {
  try {
    const { emoji } = req.body;
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    const existingReaction = issue.reactions.find(
      r => r.user.toString() === req.user.id && r.emoji === emoji
    );
    
    if (existingReaction) {
      issue.reactions = issue.reactions.filter(
        r => !(r.user.toString() === req.user.id && r.emoji === emoji)
      );
    } else {
      issue.reactions.push({
        user: req.user.id,
        emoji
      });
    }
    
    await issue.save();
    res.json({ message: 'Reaction updated', issue });
  } catch (error) {
    res.status(500).json({ message: 'Error adding reaction', error: error.message });
  }
};
