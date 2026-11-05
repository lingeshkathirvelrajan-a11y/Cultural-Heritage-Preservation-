import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const SearchBar = ({ placeholder = 'Search heritage sites, festivals, museums...', className = '' }) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const suggestions = [
    { label: 'Taj Mahal', type: 'heritage', path: '/heritage?search=Taj Mahal' },
    { label: 'Diwali Festival', type: 'festival', path: '/festivals?search=Diwali' },
    { label: 'National Museum Delhi', type: 'museum', path: '/museums?search=National Museum' },
    { label: 'Ajanta Caves', type: 'heritage', path: '/heritage?search=Ajanta' },
    { label: 'Holi Festival', type: 'festival', path: '/festivals?search=Holi' },
  ].filter((s) => query && s.label.toLowerCase().includes(query.toLowerCase()));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/heritage?search=${encodeURIComponent(query.trim())}`);
      setFocused(false);
    }
  };

  const handleSuggestion = (path) => {
    navigate(path);
    setQuery('');
    setFocused(false);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setFocused(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit} role="search">
        <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl border-2 bg-white/90 backdrop-blur-sm transition-all duration-300 ${
          focused ? 'border-primary-400 shadow-cultural-lg' : 'border-primary-200 shadow-cultural'
        }`}>
          <FiSearch className="text-accent-400 flex-shrink-0" size={20} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 200)}
            placeholder={placeholder}
            className="flex-1 bg-transparent outline-none text-charcoal placeholder-gray-400 text-sm"
            aria-label="Search"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-gray-400 hover:text-accent-500 transition-colors"
              aria-label="Clear search"
            >
              <FiX size={16} />
            </button>
          )}
          <button
            type="submit"
            className="bg-accent-500 text-white px-4 py-1.5 rounded-xl text-sm font-medium hover:bg-accent-600 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      <AnimatePresence>
        {focused && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-cultural-xl border border-primary-100 z-50 overflow-hidden"
          >
            {suggestions.map((s, i) => (
              <button
                key={i}
                onMouseDown={() => handleSuggestion(s.path)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-50 transition-colors text-left"
              >
                <FiSearch size={14} className="text-gray-400" />
                <span className="text-sm text-charcoal">{s.label}</span>
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full capitalize ${
                  s.type === 'heritage' ? 'bg-primary-100 text-accent-600'
                  : s.type === 'festival' ? 'bg-orange-100 text-orange-600'
                  : 'bg-blue-100 text-blue-600'
                }`}>
                  {s.type}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
