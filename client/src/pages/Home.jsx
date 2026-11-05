import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin, FiCalendar, FiCamera, FiStar, FiUsers } from 'react-icons/fi';
import { heritageAPI, festivalAPI, museumAPI, analyticsAPI } from '../services/api';
import MainLayout from '../components/layout/MainLayout';
import SearchBar from '../components/common/SearchBar';
import { getHeritagePlaceholderImage, getFestivalPlaceholderImage, truncateText } from '../utils/helpers';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const StatCard = ({ icon, value, label }) => (
  <motion.div variants={fadeUp} className="text-center">
    <div className="text-4xl mb-1">{icon}</div>
    <div className="font-display font-bold text-3xl text-accent-600">{value}+</div>
    <div className="text-gray-500 text-sm mt-1">{label}</div>
  </motion.div>
);

const HeritageCard = ({ item, index }) => (
  <motion.div
    variants={fadeUp}
    custom={index}
    whileHover={{ y: -6 }}
    className="heritage-card group cursor-pointer"
  >
    <Link to={`/heritage/${item._id}`}>
      <div className="relative overflow-hidden h-52">
        <img
          src={item.images?.[0]?.url || getHeritagePlaceholderImage(index)}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {item.unescoStatus && (
          <span className="absolute top-3 left-3 bg-primary-400 text-accent-700 text-xs font-bold px-2.5 py-1 rounded-full">
            UNESCO
          </span>
        )}
        {item.isFeatured && (
          <span className="absolute top-3 right-3 bg-accent-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display font-semibold text-accent-700 text-lg mb-1 line-clamp-1">{item.name}</h3>
        <p className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
          <FiMapPin size={12} className="text-primary-500" />
          {item.location?.district}, {item.location?.state}
        </p>
        <p className="text-sm text-gray-600 line-clamp-2">{truncateText(item.description, 100)}</p>
      </div>
    </Link>
  </motion.div>
);

const Home = () => {
  const [featuredHeritage, setFeaturedHeritage] = useState([]);
  const [featuredFestivals, setFeaturedFestivals] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [hRes, fRes, sRes] = await Promise.allSettled([
          heritageAPI.getFeatured(),
          festivalAPI.getFeatured(),
          analyticsAPI.getStats(),
        ]);
        if (hRes.status === 'fulfilled') setFeaturedHeritage(hRes.value.data.data || []);
        if (fRes.status === 'fulfilled') setFeaturedFestivals(fRes.value.data.data || []);
        if (sRes.status === 'fulfilled') setStats(sRes.value.data.data || {});
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Sample data fallback when no DB data
  const sampleHeritage = [
    { _id: '1', name: 'Taj Mahal', description: 'An ivory-white marble mausoleum on the south bank of the Yamuna river in Agra.', location: { district: 'Agra', state: 'Uttar Pradesh' }, unescoStatus: true, isFeatured: true, images: [{ url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80' }] },
    { _id: '2', name: 'Hampi Ruins', description: 'Ancient ruins of the Vijayanagara Empire, a UNESCO World Heritage Site.', location: { district: 'Vijayanagara', state: 'Karnataka' }, unescoStatus: true, images: [{ url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80' }] },
    { _id: '3', name: 'Khajuraho Temples', description: 'Group of Hindu and Jain temples famous for Nagara-style architectural symbolism.', location: { district: 'Chhatarpur', state: 'Madhya Pradesh' }, unescoStatus: true, images: [{ url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80' }] },
    { _id: '4', name: 'Ajanta Caves', description: '29 rock-cut Buddhist cave monuments dating from 2nd century BCE.', location: { district: 'Aurangabad', state: 'Maharashtra' }, unescoStatus: true, images: [{ url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80' }] },
    { _id: '5', name: 'Sun Temple Konark', description: 'A 13th-century Sun Temple at Konark, Odisha dedicated to the Hindu god Surya.', location: { district: 'Puri', state: 'Odisha' }, unescoStatus: true, images: [{ url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80' }] },
    { _id: '6', name: 'Red Fort', description: 'A historic fort complex in Old Delhi that served as the main residence of the Mughal Emperors.', location: { district: 'Delhi', state: 'Delhi' }, isFeatured: true, images: [{ url: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?w=600&q=80' }] },
  ];

  const displayHeritage = featuredHeritage.length > 0 ? featuredHeritage : sampleHeritage;
  const sampleStats = { approvedHeritage: 500, totalMuseums: 120, totalFestivals: 300, totalUsers: 5000 };
  const displayStats = Object.keys(stats).length > 0 ? stats : sampleStats;

  const testimonials = [
    { name: 'Dr. Priya Sharma', role: 'Heritage Researcher', text: 'This platform has revolutionized how we document and share India\'s rich cultural heritage. An incredible resource for researchers worldwide.', avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=F0DC82&color=5C4033' },
    { name: 'Arjun Mehta', role: 'History Enthusiast', text: 'Discovered so many hidden gems through this platform. The interactive maps and virtual tours are absolutely stunning.', avatar: 'https://ui-avatars.com/api/?name=Arjun+Mehta&background=F0DC82&color=5C4033' },
    { name: 'Prof. Lakshmi Nair', role: 'Cultural Studies, IIT Delhi', text: 'A comprehensive digital archive that bridges the gap between traditional knowledge and modern technology. Highly recommended.', avatar: 'https://ui-avatars.com/api/?name=Lakshmi+Nair&background=F0DC82&color=5C4033' },
  ];

  return (
    <MainLayout>
      {/* ── HERO ───────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream-300 via-white to-primary-100 pattern-overlay">
        {/* Decorative bg image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1400&q=60"
            alt="Cultural Heritage Background"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-cream-300/40 to-white/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-20">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-flex items-center gap-2 bg-primary-100 text-accent-600 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-primary-200">
              🏛️ India's Premier Heritage Platform
            </span>
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-accent-700 mb-6 leading-tight"
          >
            Preserving India's
            <span className="block gradient-text-gold">Cultural Heritage</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-gray-600 text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Explore thousands of heritage sites, ancient monuments, festivals, and museums. 
            Document, discover, and protect our cultural legacy for future generations.
          </motion.p>

          <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp} className="max-w-2xl mx-auto mb-8">
            <SearchBar />
          </motion.div>

          <motion.div
            initial="hidden" animate="visible" custom={4} variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/heritage" className="btn-primary text-base px-8 py-4 flex items-center gap-2">
              Explore Heritage <FiArrowRight size={18} />
            </Link>
            <Link to="/virtual-tour" className="btn-secondary text-base px-8 py-4">
              Virtual Tours
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-accent-400 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-accent-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ── STATS ──────────────────────────── */}
      <section className="py-16 bg-accent-600 pattern-overlay">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <StatCard icon="🏛️" value={displayStats.approvedHeritage || 500} label="Heritage Sites" />
            <StatCard icon="🏛" value={displayStats.totalMuseums || 120} label="Museums" />
            <StatCard icon="🎉" value={displayStats.totalFestivals || 300} label="Festivals" />
            <StatCard icon="👥" value={displayStats.totalUsers || 5000} label="Registered Users" />
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT / MISSION ────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <span className="badge badge-buff mb-4">Our Mission</span>
              <h2 className="section-heading mb-6">Bridging Past & Future</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                The Cultural Heritage Preservation Platform is India's most comprehensive digital repository 
                for cultural heritage sites, ancient monuments, traditional festivals, and historic museums.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We empower researchers, historians, and enthusiasts to document, discover, and protect 
                our shared cultural legacy using cutting-edge technology while honoring ancient traditions.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '📚', label: 'Digital Archiving', desc: 'Preserve ancient documents and manuscripts' },
                  { icon: '🗺️', label: 'Interactive Maps', desc: 'Explore sites with geolocation' },
                  { icon: '👥', label: 'Community', desc: 'Connect researchers worldwide' },
                  { icon: '🤖', label: 'AI-Powered', desc: 'Smart recommendations coming soon' },
                ].map(({ icon, label, desc }) => (
                  <div key={label} className="flex items-start gap-3 p-4 bg-cream-300 rounded-xl">
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <p className="font-semibold text-accent-700 text-sm">{label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=700&q=80"
                  alt="Heritage Preservation"
                  className="rounded-3xl shadow-cultural-xl w-full object-cover h-96"
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -left-6 glass-card p-4 shadow-cultural-lg">
                  <p className="font-display font-bold text-accent-700 text-2xl">40+</p>
                  <p className="text-sm text-gray-600">UNESCO World Heritage Sites</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURED HERITAGE ──────────────── */}
      <section className="py-20 bg-cream-300">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="badge badge-buff mb-3">Featured</span>
            <h2 className="section-heading mb-4">Iconic Heritage Sites</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover India's most remarkable cultural heritage sites, from ancient temples to Mughal monuments.
            </p>
          </motion.div>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayHeritage.slice(0, 6).map((item, i) => (
              <HeritageCard key={item._id} item={item} index={i} />
            ))}
          </motion.div>
          <div className="text-center mt-10">
            <Link to="/heritage" className="btn-primary inline-flex items-center gap-2">
              View All Heritage Sites <FiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FESTIVALS ──────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="badge badge-buff mb-3">Celebrations</span>
            <h2 className="section-heading mb-4">Cultural Festivals</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Immerse yourself in the vibrant tapestry of India's traditional festivals and celebrations.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Diwali', state: 'Pan India', desc: 'The festival of lights celebrated across India with lamps, fireworks, and sweets.', img: 'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=600&q=80' },
              { name: 'Holi', state: 'Pan India', desc: 'The colorful spring festival celebrating the triumph of good over evil.', img: 'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=600&q=80' },
              { name: 'Pongal', state: 'Tamil Nadu', desc: 'A harvest festival giving thanks to the sun, earth, and farm animals.', img: 'https://images.unsplash.com/photo-1617306758424-d52bfa6e5a05?w=600&q=80' },
            ].map((fest, i) => (
              <motion.div key={fest.name} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} whileHover={{ y: -6 }} className="heritage-card group">
                <Link to="/festivals">
                  <div className="relative h-52 overflow-hidden">
                    <img src={fest.img} alt={fest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="font-display font-bold text-xl">{fest.name}</p>
                      <p className="flex items-center gap-1 text-xs opacity-80"><FiMapPin size={11} />{fest.state}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-600 line-clamp-2">{fest.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/festivals" className="btn-secondary inline-flex items-center gap-2">View All Festivals <FiArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ────────────────── */}
      <section className="py-20 bg-accent-600 pattern-overlay">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-primary-400/20 text-primary-300 text-sm font-medium px-4 py-2 rounded-full mb-3">🖼️ Gallery</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Visual Heritage Archive</h2>
            <p className="text-primary-200 max-w-xl mx-auto">Browse thousands of high-quality images capturing India's magnificent heritage.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=80',
              'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80',
              'https://images.unsplash.com/photo-1548013146-72479768bada?w=400&q=80',
              'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80',
              'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=80',
              'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=400&q=80',
              'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&q=80',
              'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
            ].map((img, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.05} variants={fadeUp} whileHover={{ scale: 1.04 }} className="rounded-2xl overflow-hidden aspect-square cursor-pointer shadow-lg">
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/gallery" className="inline-flex items-center gap-2 bg-primary-400 text-accent-700 font-semibold px-8 py-3 rounded-xl hover:bg-primary-300 transition-colors">
              <FiCamera size={18} /> View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────── */}
      <section className="py-20 bg-cream-300">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="badge badge-buff mb-3"><FiStar size={12} className="text-primary-500" /> Testimonials</span>
            <h2 className="section-heading mb-4">What Our Community Says</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="glass-card p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <FiStar key={j} size={14} className="text-primary-400 fill-current" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border-2 border-primary-300" />
                  <div>
                    <p className="font-semibold text-accent-700 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────── */}
      <section className="py-20 bg-buff-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display font-bold text-4xl text-accent-700 mb-4">Join the Preservation Movement</h2>
            <p className="text-accent-600 text-lg mb-8">Help document and preserve India's cultural heritage. Register as a researcher, explorer, or contribute to our growing community.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register" className="bg-accent-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-accent-700 transition-colors flex items-center gap-2">
                <FiUsers size={18} /> Join Now — It's Free
              </Link>
              <Link to="/about" className="bg-white/80 text-accent-600 font-semibold px-8 py-4 rounded-xl hover:bg-white transition-colors">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
