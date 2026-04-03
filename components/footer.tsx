'use client';

import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Municipality</h3>
            <p className="text-sm text-gray-400 mb-4">
              Building a better community together through transparency, innovation, and engagement.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#announcements" className="hover:text-blue-400 transition-colors">Announcements</a></li>
              <li><a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#news" className="hover:text-blue-400 transition-colors">News</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Permits</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Public Safety</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Parks & Recreation</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Utilities</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Library</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="font-semibold">Phone:</span><br />
                (555) 123-4567
              </li>
              <li>
                <span className="font-semibold">Email:</span><br />
                info@municipality.gov
              </li>
              <li>
                <span className="font-semibold">Hours:</span><br />
                Mon - Fri: 9 AM - 5 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Footer Links */}
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Accessibility</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Sitemap</a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-right">
              <p>&copy; {currentYear} Municipality. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
