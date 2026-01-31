const LostFound = require('../models/LostFound');

exports.createLostFoundItem = async (req, res) => {
  try {
    const { itemName, description, category, type, location, date, images } = req.body;
    const user = await require('../models/User').findById(req.user.id);
    
    const item = new LostFound({
      itemName,
      description,
      category,
      type,
      location,
      date,
      images: images || [],
      reportedBy: req.user.id,
      hostel: user.hostel,
      block: user.block
    });
    
    await item.save();
    await item.populate('reportedBy');
    
    res.status(201).json({
      message: 'Item reported successfully',
      item
    });
  } catch (error) {
    res.status(500).json({ message: 'Error reporting item', error: error.message });
  }
};

exports.getLostFoundItems = async (req, res) => {
  try {
    const { type, status, category, hostel } = req.query;
    const filter = {};
    
    if (type) filter.type = type;
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (hostel) filter.hostel = hostel;
    
    const items = await LostFound.find(filter)
      .populate('reportedBy')
      .populate('claimedBy')
      .populate('claims.claimedBy')
      .sort({ createdAt: -1 });
    
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching items', error: error.message });
  }
};

exports.claimItem = async (req, res) => {
  try {
    const { reason } = req.body;
    const item = await LostFound.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    const claim = {
      claimedBy: req.user.id,
      reason,
      status: 'pending'
    };
    
    item.claims.push(claim);
    await item.save();
    await item.populate('claims.claimedBy');
    
    res.json({ message: 'Claim submitted', item });
  } catch (error) {
    res.status(500).json({ message: 'Error claiming item', error: error.message });
  }
};

exports.approveClaim = async (req, res) => {
  try {
    const { claimId } = req.body;
    const item = await LostFound.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    if (!['management', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const claim = item.claims.id(claimId);
    if (claim) {
      claim.status = 'approved';
      item.status = 'claimed';
      item.claimedBy = claim.claimedBy;
      item.claimedAt = new Date();
      
      item.claims.forEach(c => {
        if (c._id.toString() !== claimId) {
          c.status = 'rejected';
        }
      });
    }
    
    await item.save();
    res.json({ message: 'Claim approved', item });
  } catch (error) {
    res.status(500).json({ message: 'Error approving claim', error: error.message });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const item = await LostFound.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    if (item.reportedBy.toString() !== req.user.id && !['admin', 'management'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    await LostFound.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting item', error: error.message });
  }
};
