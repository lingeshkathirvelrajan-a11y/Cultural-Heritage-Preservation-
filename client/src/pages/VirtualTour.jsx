import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiMaximize, FiMapPin } from 'react-icons/fi';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';

const tours = [
  { id: 1, name: 'Taj Mahal 360°', location: 'Agra, UP', thumbnail: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80', embedUrl: 'https://www.google.com/maps/embed?pb=!4v1629882376050!6m8!1m7!1sCAoSLEFGMVFpcE5YeElxWjViS0lqcEZxWDlxUFlCbXJkSTlJQ0lOUU51T1J1cVQ4!2m2!1d27.1750151!2d78.0421552!3f180!4b1!5sCAoSLEFGMVFpcE5keHlURmVMQVNEdEZIN0V5c0hoOVQyTjEyUW5Sek9RYUoxZzZR', type: '360°' },
  { id: 2, name: 'Red Fort Virtual Tour', location: 'Delhi', thumbnail: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?w=600&q=80', embedUrl: 'https://www.google.com/maps/embed?pb=!4v1629882376050!6m8!1m7!1sCAoSLEFGMVFpcE5YeElxWjViS0lqcEZxWDlxUFlCbXJkSTlJQ0lOUU51T1J1cVQ4!2m2!1d28.6562!2d77.2410!3f180!4b1', type: '360°' },
  { id: 3, name: 'Hampi Ruins Tour', location: 'Karnataka', thumbnail: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80', embedUrl: null, type: 'Video' },
  { id: 4, name: 'Ajanta Caves', location: 'Maharashtra', thumbnail: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80', embedUrl: null, type: 'Video' },
  { id: 5, name: 'Golden Temple', location: 'Amritsar', thumbnail: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=600&q=80', embedUrl: null, type: '360°' },
  { id: 6, name: 'Mysore Palace', location: 'Karnataka', thumbnail: 'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?w=600&q=80', embedUrl: null, type: 'Video' },
];

const VirtualTour = () => {
  const [active, setActive] = useState(null);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Virtual Tours' }]} />
        <div className="text-center mb-10">
          <h1 className="section-heading mb-3">Virtual Heritage Tours</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Experience India's most magnificent heritage sites without leaving your home through immersive 360° tours and video walkthroughs.</p>
        </div>

        {active && (
          <div className="mb-8">
            <div className="relative bg-black rounded-3xl overflow-hidden" style={{ paddingBottom: '56.25%' }}>
              {active.embedUrl ? (
                <iframe
                  title={active.name}
                  src={active.embedUrl}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-700 to-accent-900">
                  <div className="text-center text-white">
                    <FiPlay size={64} className="mx-auto mb-4 opacity-70" />
                    <p className="font-display text-2xl font-bold mb-2">{active.name}</p>
                    <p className="text-primary-200">Virtual tour coming soon</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-3">
              <div>
                <h2 className="font-display font-bold text-accent-700 text-xl">{active.name}</h2>
                <p className="flex items-center gap-1 text-sm text-gray-500"><FiMapPin size={13} />{active.location}</p>
              </div>
              <button onClick={() => setActive(null)} className="btn-secondary text-sm py-2 px-4">Close Tour</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tours.map((tour, i) => (
            <motion.div key={tour.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }} className="heritage-card group cursor-pointer" onClick={() => setActive(tour)}>
              <div className="relative h-52 overflow-hidden">
                <img src={tour.thumbnail} alt={tour.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50 group-hover:scale-110 transition-transform">
                    <FiPlay size={24} className="text-white ml-1" />
                  </div>
                </div>
                <span className={`absolute top-3 right-3 badge ${tour.type === '360°' ? 'bg-primary-400 text-accent-700' : 'bg-blue-500 text-white'}`}>{tour.type}</span>
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold text-accent-700">{tour.name}</h3>
                <p className="flex items-center gap-1 text-xs text-gray-500 mt-1"><FiMapPin size={11} />{tour.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default VirtualTour;
