import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Breadcrumb = ({ items = [] }) => (
  <motion.nav
    initial={{ opacity: 0, y: -5 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex items-center gap-1 text-sm text-gray-500 mb-6 flex-wrap"
    aria-label="Breadcrumb"
  >
    <Link
      to="/"
      className="flex items-center gap-1 hover:text-accent-500 transition-colors"
    >
      <FiHome size={14} />
      <span>Home</span>
    </Link>

    {items.map((item, i) => (
      <React.Fragment key={i}>
        <FiChevronRight size={14} className="text-gray-400 flex-shrink-0" />
        {item.href && i < items.length - 1 ? (
          <Link to={item.href} className="hover:text-accent-500 transition-colors truncate max-w-xs">
            {item.label}
          </Link>
        ) : (
          <span className="text-accent-600 font-medium truncate max-w-xs">{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </motion.nav>
);

export default Breadcrumb;
