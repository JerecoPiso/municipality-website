'use client';

import { newsArticles } from '@/data/news';
import { Calendar, User, Clock } from 'lucide-react';

export default function News() {
  const featuredNews = newsArticles[0];
  const otherNews = newsArticles.slice(1);

  return (
    <section id="news" className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-slideInTop">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
            Latest News
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto animate-slideInRight" style={{ animationDelay: '0.2s' }}>
            Read the latest news and updates from our municipality
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-12 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 animate-scaleUp" style={{ animationDelay: '0.3s' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-64 md:h-full overflow-hidden">
              <img
                src={featuredNews.image}
                alt={featuredNews.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="bg-white dark:bg-slate-800 p-8 md:p-10 flex flex-col justify-center">
              <span className="inline-block bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-bold mb-4 w-fit">
                {featuredNews.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {featuredNews.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {featuredNews.excerpt}
              </p>
              <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {new Date(featuredNews.date).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-2">
                  <User size={16} />
                  {featuredNews.author}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {featuredNews.readTime} min read
                </span>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors w-fit">
                Read Full Article
              </button>
            </div>
          </div>
        </div>

        {/* Other News Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherNews.map((article, index) => (
            <div
              key={article.id}
              className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 animate-scaleUp"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-40">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="inline-block bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-xs font-bold mb-3">
                  {article.category}
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
                <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(article.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {article.readTime} min
                  </span>
                </div>
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold text-sm">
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
