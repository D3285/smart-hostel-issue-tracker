import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import ProtectedRoute from '../../components/ProtectedRoute';
import { issueAPI } from '../../utils/apiClient';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function IssueDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('👍');

  useEffect(() => {
    if (id) {
      fetchIssue();
    }
  }, [id]);

  const fetchIssue = async () => {
    try {
      const response = await issueAPI.getIssueById(id);
      setIssue(response.data);
    } catch (error) {
      toast.error('Failed to fetch issue');
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await issueAPI.addComment(id, commentText);
      toast.success('Comment added');
      setCommentText('');
      fetchIssue();
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  const handleAddReaction = async (emoji) => {
    try {
      await issueAPI.addReaction(id, emoji);
      fetchIssue();
    } catch (error) {
      toast.error('Failed to add reaction');
    }
  };

  if (loading) return <Layout><div>Loading...</div></Layout>;
  if (!issue) return <Layout><div>Issue not found</div></Layout>;

  const emojis = ['👍', '❤️', '😂', '😮', '😢', '🔥'];

  return (
    <ProtectedRoute>
      <Layout>
        <div className="max-w-4xl mx-auto">
          <button onClick={() => router.back()} className="text-blue-600 hover:underline mb-4">
            ← Back
          </button>

          <div className="bg-white rounded-lg shadow p-8 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{issue.title}</h1>
                <p className="text-gray-500">#{issue._id?.slice(-6)}</p>
              </div>
              <span className="px-4 py-2 rounded-full font-medium text-white bg-blue-600">
                {issue.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
              <div>
                <p className="text-gray-600">Category</p>
                <p className="font-medium">{issue.category}</p>
              </div>
              <div>
                <p className="text-gray-600">Priority</p>
                <p className="font-medium">{issue.priority}</p>
              </div>
              <div>
                <p className="text-gray-600">Location</p>
                <p className="font-medium">{issue.block}/{issue.room}</p>
              </div>
              <div>
                <p className="text-gray-600">Reporter</p>
                <p className="font-medium">{issue.reporter?.name}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{issue.description}</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-500">Reactions:</p>
              <div className="flex gap-2 mt-2">
                {emojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleAddReaction(emoji)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xl"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 flex-wrap mt-3">
                {issue.reactions?.map((reaction, idx) => (
                  <span key={idx} className="bg-gray-100 px-2 py-1 rounded text-sm">
                    {reaction.emoji}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-8 mb-6">
            <h3 className="text-2xl font-bold mb-4">Comments</h3>

            <form onSubmit={handleAddComment} className="mb-6">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2"
                placeholder="Add a comment..."
                rows="3"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Post Comment
              </button>
            </form>

            <div className="space-y-4">
              {issue.comments?.map((comment) => (
                <div key={comment._id} className="bg-gray-50 p-4 rounded">
                  <div className="flex justify-between mb-2">
                    <p className="font-semibold text-gray-900">{comment.user?.name}</p>
                    <p className="text-sm text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</p>
                  </div>
                  <p className="text-gray-700">{comment.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
