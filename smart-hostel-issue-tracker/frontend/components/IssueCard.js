import React, { useEffect, useState } from 'react';
import { issueAPI } from '../utils/apiClient';
import toast from 'react-hot-toast';

export default function IssueCard({ issue, onUpdate }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setIsLoading(true);
    try {
      await issueAPI.updateStatus(issue._id, newStatus);
      toast.success('Status updated');
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setIsLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'bg-blue-100 text-blue-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      emergency: 'bg-red-100 text-red-800',
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      plumbing: '🚰',
      electrical: '⚡',
      cleanliness: '🧹',
      internet: '📡',
      furniture: '🛋️',
      maintenance: '🔧',
      other: '📋',
    };
    return icons[category] || '📋';
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{getCategoryIcon(issue.category)} {issue.title}</h3>
          <p className="text-sm text-gray-500">#{issue._id?.slice(-6)}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(issue.priority)}`}>
          {issue.priority}
        </span>
      </div>

      <p className="text-gray-600 mb-3 line-clamp-2">{issue.description}</p>

      <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
        <div>📍 {issue.block}/{issue.room}</div>
        <div>👤 {issue.reporter?.name || 'Anonymous'}</div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs font-medium text-white bg-gray-800 px-2 py-1 rounded">
          {issue.status.replace('_', ' ').toUpperCase()}
        </span>
        <select
          value={issue.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          disabled={isLoading}
          className="text-sm border border-gray-300 rounded px-2 py-1"
        >
          <option value="reported">Reported</option>
          <option value="assigned">Assigned</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </div>
    </div>
  );
}
