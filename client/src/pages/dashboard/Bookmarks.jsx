import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookmark, FiMapPin, FiArrowRight, FiTrash2 } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { heritageAPI } from '../../services/api';
import { getHeritagePlaceholderImage, truncateText } from '../../utils/helpers';
import toast from 'react-hot-toast';

const sampleBookmarks = [
  { _id: '1', name: 'Taj Mahal', description: 'An ivory-white marble mausoleum on the right bank of the Yamuna.', location: { district: 'Agra', state: 'Uttar Pradesh' }, images: [{ url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80' }], unescoStatus: true },
  { _id: '2', name: 'Hampi Ruins', description: 'Ancient ruins of the Vijayanagara Empire, a UNESCO World Heritage Site.', location: { district: 'Vijayanagara', state: 'Karnataka' }, images: [{ url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80' }], unescoStatus: true },
  { _id: '3', name: 'Red Fort', description: 'A historic fort complex in Old Delhi that served as the main residence of the Mughal Emperors.', location: { district: 'Delhi', state: 'Delhi' }, images: [{ url: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?w=600&q=80' }] },
];

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      setLoading(true);
      try {
        const { data } = await heritageAPI.getAll({ bookmarked: true, limit: 20 });
        setBookmarks(data.data || []);
      } catch {
        setBookmarks(sampleBookmarks);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, []);

  const handleRemove = async (id) => {
    try {
      await heritageAPI.toggleBookmark(id);
      setBookmarks((prev) => prev.filter((b) => b._id !== id));
      toast.success('Bookmark removed');
    } catch {
      toast.error('Failed to remove bookmark');
    }
  };

  const display = bookmarks.length > 0 ? bookmarks : sampleBookmarks;

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-accent-700">My Bookmarks</h1>
            <p className="text-gray-500 text-sm mt-1">Heritage sites you've saved for later</p>
          </div>
          <span className="badge badge-buff">{display.length} saved</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="skeleton h-64 rounded-2xl" />
            ))}
          </div>
        ) : display.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <FiBookmark size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="font-display font-semibold text-accent-700 text-lg mb-2">No bookmarks yet</h3>
            <p className="text-gray-500 text-sm mb-6">
              Start exploring heritage sites and bookmark your favourites.
            </p>
            <Link to="/heritage" className="btn-primary inline-flex items-center gap-2">
              Explore Heritage <FiArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {display.map((item, i) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="heritage-card group relative"
              >
                {/* Remove bookmark button */}
                <button
                  onClick={() => handleRemove(item._id)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-white transition-all shadow-sm"
                  aria-label="Remove bookmark"
                >
                  <FiTrash2 size={14} />
                </button>

                <Link to={`/heritage/${item._id}`}>
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={item.images?.[0]?.url || getHeritagePlaceholderImage(i)}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    {item.unescoStatus && (
                      <span className="absolute top-3 left-3 bg-primary-400 text-accent-700 text-xs font-bold px-2.5 py-1 rounded-full">
                        UNESCO
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-accent-700 text-base mb-1 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <FiMapPin size={11} className="text-primary-500" />
                      {item.location?.district}, {item.location?.state}
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {truncateText(item.description, 90)}
                    </p>
                    <p className="text-xs text-accent-500 font-medium mt-3 flex items-center gap-1">
                      View Details <FiArrowRight size={12} />
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Bookmarks;
