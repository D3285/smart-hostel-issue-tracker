const Issue = require('../models/Issue');
const Hostel = require('../models/Hostel');

exports.getAnalytics = async (req, res) => {
  try {
    if (!['management', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const user = await require('../models/User').findById(req.user.id);
    const hostelFilter = user.hostel ? { hostel: user.hostel } : {};
    
    const issues = await Issue.find({
      ...hostelFilter,
      visibility: 'public'
    });
    
    const categoryStats = {};
    const statusStats = {};
    const priorityStats = {};
    
    issues.forEach(issue => {
      categoryStats[issue.category] = (categoryStats[issue.category] || 0) + 1;
      statusStats[issue.status] = (statusStats[issue.status] || 0) + 1;
      priorityStats[issue.priority] = (priorityStats[issue.priority] || 0) + 1;
    });
    
    const resolvedIssues = issues.filter(i => i.status === 'resolved');
    const avgResolutionTime = resolvedIssues.length > 0
      ? resolvedIssues.reduce((sum, issue) => {
          const time = new Date(issue.resolvedAt) - new Date(issue.createdAt);
          return sum + time;
        }, 0) / resolvedIssues.length / (1000 * 60 * 60)
      : 0;
    
    const pendingIssues = issues.filter(i => ['reported', 'assigned', 'in_progress'].includes(i.status));
    
    res.json({
      totalIssues: issues.length,
      categoryStats,
      statusStats,
      priorityStats,
      resolvedCount: resolvedIssues.length,
      pendingCount: pendingIssues.length,
      avgResolutionTimeHours: Math.round(avgResolutionTime * 100) / 100
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics', error: error.message });
  }
};

exports.getDashboardMetrics = async (req, res) => {
  try {
    if (!['management', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const user = await require('../models/User').findById(req.user.id);
    const hostelFilter = user.hostel ? { hostel: user.hostel } : {};
    
    const issues = await Issue.find(hostelFilter);
    const recentIssues = await Issue.find(hostelFilter)
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('reporter');
    
    const blockStats = {};
    issues.forEach(issue => {
      if (issue.block) {
        blockStats[issue.block] = (blockStats[issue.block] || 0) + 1;
      }
    });
    
    res.json({
      totalIssues: issues.length,
      openIssues: issues.filter(i => ['reported', 'assigned', 'in_progress'].includes(i.status)).length,
      resolvedIssues: issues.filter(i => i.status === 'resolved').length,
      closedIssues: issues.filter(i => i.status === 'closed').length,
      blockStats,
      recentIssues
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching metrics', error: error.message });
  }
};
