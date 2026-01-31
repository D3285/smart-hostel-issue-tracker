const Announcement = require('../models/Announcement');

exports.createAnnouncement = async (req, res) => {
  try {
    const { title, content, type, targetHostels, targetBlocks, targetRoles, startDate, endDate } = req.body;
    
    if (!['management', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const announcement = new Announcement({
      title,
      content,
      type: type || 'general',
      targetHostels,
      targetBlocks,
      targetRoles: targetRoles || ['student', 'management'],
      createdBy: req.user.id,
      startDate,
      endDate
    });
    
    await announcement.save();
    await announcement.populate('createdBy');
    
    res.status(201).json({
      message: 'Announcement created successfully',
      announcement
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating announcement', error: error.message });
  }
};

exports.getAnnouncements = async (req, res) => {
  try {
    const { type, hostel, block } = req.query;
    const filter = { isActive: true };
    
    if (type) filter.type = type;
    if (hostel) filter.targetHostels = hostel;
    
    const announcements = await Announcement.find(filter)
      .populate('createdBy')
      .sort({ createdAt: -1 });
    
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching announcements', error: error.message });
  }
};

exports.updateAnnouncement = async (req, res) => {
  try {
    if (!['management', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('createdBy');
    
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    
    res.json({ message: 'Announcement updated', announcement });
  } catch (error) {
    res.status(500).json({ message: 'Error updating announcement', error: error.message });
  }
};

exports.deleteAnnouncement = async (req, res) => {
  try {
    if (!['management', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    
    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting announcement', error: error.message });
  }
};
