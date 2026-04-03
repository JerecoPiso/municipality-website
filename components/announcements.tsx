'use client';

import { announcements } from '@/data/announcements';
import { Calendar, AlertCircle } from 'lucide-react';

export default function Announcements() {
  const highPriorityAnnouncements = announcements.filter(a => a.priority === 'high');

  return (
    <section id="announcements" className="py-16 md:py-24 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Announcements
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Stay updated with the latest news and announcements from our municipality
          </p>
        </div>

        {/* High Priority Alert */}
        {highPriorityAnnouncements.length > 0 && (
          <div className="mb-8">
            {highPriorityAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-6 rounded-lg flex gap-4 animate-slideInTop animate-glow"
              >
                <AlertCircle className="text-red-500 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    {announcement.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    {announcement.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(announcement.date).toLocaleDateString()}
                    </span>
                    <span className="bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 px-3 py-1 rounded-full text-xs font-medium">
                      {announcement.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.map((announcement, index) => (
            <div
              key={announcement.id}
              className="bg-white dark:bg-slate-700 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-scaleUp stagger-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={announcement.image}
                  alt={announcement.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-medium">
                    {announcement.category}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(announcement.date).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {announcement.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                  {announcement.description}
                </p>
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold text-sm">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
