import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiDownload } from 'react-icons/fi';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';

const galleryItems = [
  { id: 1, url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=70', title: 'Taj Mahal', category: 'Heritage', location: 'Agra, UP' },
  { id: 2, url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=70', title: 'Khajuraho Temple', category: 'Heritage', location: 'MP' },
  { id: 3, url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=70', title: 'Jama Masjid', category: 'Heritage', location: 'Delhi' },
  { id: 4, url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=400&q=70', title: 'Hawa Mahal', category: 'Heritage', location: 'Jaipur, Rajasthan' },
  { id: 5, url: 'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=400&q=70', title: 'Diwali Celebrations', category: 'Festival', location: 'India' },
  { id: 6, url: 'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=400&q=70', title: 'Holi Festival', category: 'Festival', location: 'India' },
  { id: 7, url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70', title: 'National Museum', category: 'Museum', location: 'New Delhi' },
  { id: 8, url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&q=70', title: 'Brihadeeswarar Temple', category: 'Heritage', location: 'Thanjavur, TN' },
  { id: 9, url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=70', title: 'Hampi Ruins', category: 'Heritage', location: 'Karnataka' },
  { id: 10, url: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=400&q=70', title: 'Golden Temple', category: 'Heritage', location: 'Amritsar, Punjab' },
  { id: 11, url: 'https://images.unsplash.com/photo-1617306758424-d52bfa6e5a05?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1617306758424-d52bfa6e5a05?w=400&q=70', title: 'Pongal Festival', category: 'Festival', location: 'Tamil Nadu' },
  { id: 12, url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&q=70', title: 'CSMVS Museum', category: 'Museum', location: 'Mumbai' },
];

const categories = ['All', 'Heritage', 'Festival', 'Museum'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === 'All' ? galleryItems : galleryItems.filter(g => g.category === activeCategory);

  const openLightbox = (item) => setLightbox(item);
  const closeLightbox = () => setLightbox(null);

  const navigate = (dir) => {
    const idx = filtered.findIndex(f => f.id === lightbox.id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Gallery' }]} />
        <div className="text-center mb-10">
          <h1 className="section-heading mb-3">Visual Heritage Archive</h1>
          <p className="text-gray-500 max-w-xl mx-auto">A curated collection of India's most stunning heritage photographs</p>
        </div>

        {/* Category filter */}
        <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${activeCategory === cat ? 'bg-accent-500 text-white shadow-md' : 'bg-cream-300 text-charcoal hover:bg-primary-100 border border-primary-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.03 }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden shadow-cultural ${i % 5 === 0 ? 'row-span-2' : ''}`}
                onClick={() => openLightbox(item)}
              >
                <img
                  src={item.thumb}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ aspectRatio: i % 5 === 0 ? '1/1.5' : '1/1', display: 'block' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="font-semibold text-sm">{item.title}</p>
                    <p className="text-xs opacity-80">{item.location}</p>
                  </div>
                  <span className={`absolute top-3 right-3 badge ${item.category === 'Heritage' ? 'bg-primary-400 text-accent-700' : item.category === 'Festival' ? 'bg-orange-400 text-white' : 'bg-blue-400 text-white'}`}>
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-4 right-4 text-white/70 hover:text-white p-2" aria-label="Close lightbox"><FiX size={28} /></button>
            <button onClick={e => { e.stopPropagation(); navigate(-1); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2" aria-label="Previous image"><FiChevronLeft size={32} /></button>
            <button onClick={e => { e.stopPropagation(); navigate(1); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2" aria-label="Next image"><FiChevronRight size={32} /></button>

            <motion.div
              key={lightbox.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-4xl max-h-screen p-8 text-center"
              onClick={e => e.stopPropagation()}
            >
              <img src={lightbox.url} alt={lightbox.title} className="max-h-[75vh] w-auto mx-auto rounded-2xl shadow-2xl" />
              <div className="mt-4 text-white">
                <p className="font-display font-bold text-xl">{lightbox.title}</p>
                <p className="text-white/70 text-sm mt-1">{lightbox.location} · {lightbox.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
};

export default Gallery;
