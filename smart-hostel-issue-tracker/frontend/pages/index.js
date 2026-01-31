import React from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const router = useRouter();
  const { user, logout } = useAuth();

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Smart Hostel</h1>
          <div className="flex gap-4 items-center">
            <a href="/issues" className="text-gray-600 hover:text-blue-600">Issues</a>
            <a href="/announcements" className="text-gray-600 hover:text-blue-600">Announcements</a>
            <a href="/lostfound" className="text-gray-600 hover:text-blue-600">Lost & Found</a>
            <button
              onClick={() => {
                logout();
                router.push('/login');
              }}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome, {user?.name}!</h2>
          <p className="text-gray-600 text-lg mb-6">
            Welcome to the Smart Hostel Issue Tracking System. Here you can report, track, and manage hostel-related issues.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-lg p-6 hover:shadow-lg transition cursor-pointer"
              onClick={() => router.push('/issues')}>
              <h3 className="text-2xl font-bold mb-2">📋 Issues</h3>
              <p>Report and track hostel issues</p>
            </div>

            <div className="bg-gradient-to-br from-green-400 to-green-600 text-white rounded-lg p-6 hover:shadow-lg transition cursor-pointer"
              onClick={() => router.push('/announcements')}>
              <h3 className="text-2xl font-bold mb-2">📢 Announcements</h3>
              <p>Stay updated with hostel news</p>
            </div>

            <div className="bg-gradient-to-br from-orange-400 to-orange-600 text-white rounded-lg p-6 hover:shadow-lg transition cursor-pointer"
              onClick={() => router.push('/lostfound')}>
              <h3 className="text-2xl font-bold mb-2">🔍 Lost & Found</h3>
              <p>Report lost or found items</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
