import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';
import { announcementAPI } from '../utils/apiClient';
import toast from 'react-hot-toast';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await announcementAPI.getAnnouncements();
      setAnnouncements(response.data);
    } catch (error) {
      toast.error('Failed to fetch announcements');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Layout><div>Loading...</div></Layout>;

  return (
    <ProtectedRoute>
      <Layout>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Announcements</h1>

          <div className="space-y-6">
            {announcements.map((announcement) => (
              <div key={announcement._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{announcement.title}</h2>
                    <p className="text-sm text-gray-500">
                      Posted by {announcement.createdBy?.name} • {new Date(announcement.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {announcement.type}
                  </span>
                </div>

                <p className="text-gray-700 mb-4 whitespace-pre-wrap">{announcement.content}</p>

                {announcement.image && (
                  <img src={announcement.image} alt="" className="w-full rounded mb-4 max-h-96 object-cover" />
                )}

                {announcement.startDate && (
                  <p className="text-sm text-gray-500">
                    Valid from {new Date(announcement.startDate).toLocaleDateString()} to{' '}
                    {new Date(announcement.endDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>

          {announcements.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No announcements at the moment.</p>
            </div>
          )}
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
