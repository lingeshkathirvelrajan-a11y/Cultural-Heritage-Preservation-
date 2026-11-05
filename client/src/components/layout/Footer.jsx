import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiLinkedin,
  FiMail, FiPhone, FiMapPin, FiArrowRight,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Subscribed to newsletter!');
      setEmail('');
    }
  };

  const quickLinks = [
    { label: 'Heritage Sites', path: '/heritage' },
    { label: 'Museums', path: '/museums' },
    { label: 'Festivals', path: '/festivals' },
    { label: 'Digital Gallery', path: '/gallery' },
    { label: 'Interactive Map', path: '/map' },
    { label: 'Archives', path: '/archives' },
  ];

  const aboutLinks = [
    { label: 'About Platform', path: '/about' },
    { label: 'Research Portal', path: '/research' },
    { label: 'Virtual Tours', path: '/virtual-tour' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'FAQ', path: '/about#faq' },
  ];

  return (
    <footer className="bg-accent-700 text-white pattern-overlay" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-primary-400 rounded-xl flex items-center justify-center">
                <span className="text-accent-700 font-bold text-xl">🏛</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-tight">Cultural Heritage</p>
                <p className="text-xs text-primary-300 leading-tight">Preservation Platform</p>
              </div>
            </Link>
            <p className="text-primary-200 text-sm leading-relaxed mb-5">
              Preserving and celebrating India's rich cultural heritage for future generations through digital archiving, research, and community engagement.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: <FiFacebook size={16} />, href: '#', label: 'Facebook' },
                { icon: <FiTwitter size={16} />, href: '#', label: 'Twitter' },
                { icon: <FiInstagram size={16} />, href: '#', label: 'Instagram' },
                { icon: <FiYoutube size={16} />, href: '#', label: 'YouTube' },
                { icon: <FiLinkedin size={16} />, href: '#', label: 'LinkedIn' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 bg-accent-600 rounded-lg flex items-center justify-center text-primary-200 hover:bg-primary-400 hover:text-accent-700 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-primary-300 text-sm uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-primary-100 hover:text-primary-300 text-sm flex items-center gap-1.5 group transition-colors"
                  >
                    <FiArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-display font-semibold text-primary-300 text-sm uppercase tracking-wider mb-4">
              About
            </h3>
            <ul className="space-y-2.5">
              {aboutLinks.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-primary-100 hover:text-primary-300 text-sm flex items-center gap-1.5 group transition-colors"
                  >
                    <FiArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact */}
            <div className="mt-6 space-y-2">
              <a href="mailto:info@culturalheritage.in" className="flex items-center gap-2 text-primary-200 hover:text-primary-300 text-sm transition-colors">
                <FiMail size={14} />
                info@culturalheritage.in
              </a>
              <a href="tel:+911234567890" className="flex items-center gap-2 text-primary-200 hover:text-primary-300 text-sm transition-colors">
                <FiPhone size={14} />
                +91 12345 67890
              </a>
              <p className="flex items-center gap-2 text-primary-200 text-sm">
                <FiMapPin size={14} className="flex-shrink-0" />
                New Delhi, India 110001
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-primary-300 text-sm uppercase tracking-wider mb-4">
              Newsletter
            </h3>
            <p className="text-primary-200 text-sm mb-4">
              Stay updated with the latest heritage discoveries, festival announcements, and cultural events.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-xl bg-accent-600 border border-accent-500 text-white placeholder-primary-300 focus:outline-none focus:border-primary-400 text-sm"
                aria-label="Email for newsletter"
                required
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-primary-400 text-accent-700 rounded-xl text-sm font-semibold hover:bg-primary-300 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-accent-600 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-300">
          <p>© {new Date().getFullYear()} Cultural Heritage Preservation Platform. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-primary-100 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-100 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
