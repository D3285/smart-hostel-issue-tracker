import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Smart Hostel</h1>
          <div className="flex gap-4">
            <a href="/issues" className="text-gray-600 hover:text-blue-600">Issues</a>
            <a href="/announcements" className="text-gray-600 hover:text-blue-600">Announcements</a>
            <a href="/lostfound" className="text-gray-600 hover:text-blue-600">Lost & Found</a>
            <a href="/profile" className="text-gray-600 hover:text-blue-600">Profile</a>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
