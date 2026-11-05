import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiMapPin, FiClock, FiPhone, FiGlobe, FiArrowLeft,
  FiShare2, FiBookmark, FiCamera,
} from 'react-icons/fi';
import { museumAPI } from '../services/api';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';
import LoadingSpinner from '../components/common/LoadingSpinner';
import InteractiveMap from '../components/map/InteractiveMap';
import { getMuseumPlaceholderImage } from '../utils/helpers';
import toast from 'react-hot-toast';

const sampleMuseum = {
  _id: 'sample',
  name: 'National Museum Delhi',
  description:
    "India's premier museum housing a vast collection of archaeological and historical artifacts spanning 5,000 years of Indian history and civilization.",
  about:
    'Founded in 1949, the National Museum in New Delhi is one of the largest museums in India. It holds a variety of articles ranging from pre-historic era to modern works of art. The museum has several sections dedicated to different aspects of Indian culture including textiles, arms, jewelry, manuscripts, and more.',
  location: {
    address: 'Janpath, New Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    coordinates: { latitude: 28.6115, longitude: 77.2195 },
  },
  gallery: [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', caption: 'Museum exterior' },
    { url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80', caption: 'Gallery hall' },
    { url: 'https://images.unsplash.com/photo-1526547541286-73a7aaa22f3b?w=800&q=80', caption: 'Artifact display' },
  ],
  ticketPrice: { adult: 20, child: 10, foreign: 650 },
  openingHours: {
    weekdays: '10:00 AM – 6:00 PM',
    weekends: '10:00 AM – 8:00 PM',
    closed: 'Monday',
  },
  contactInfo: {
    phone: '+91 11 2301 9272',
    email: 'nm-delhi@gov.in',
    website: 'https://nationalmuseumindia.gov.in',
  },
  highlights: [
    'Indus Valley Civilization gallery',
    'Mughal-era manuscripts',
    'Ancient Indian textiles',
    'Buddhist and Jain art',
    'Pre-Columbian collection',
  ],
  facilities: ['Audio Guide', 'Guided Tours', 'Gift Shop', 'Café', 'Wheelchair Accessible', 'Photography Allowed'],
  established: 1949,
};

const MuseumDetail = () => {
  const { id } = useParams();
  const [museum, setMuseum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const fetchMuseum = async () => {
      setLoading(true);
      try {
        const { data } = await museumAPI.getById(id);
        setMuseum(data.data);
      } catch {
        setMuseum({ ...sampleMuseum, _id: id });
      } finally {
        setLoading(false);
      }
    };
    fetchMuseum();
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied!');
  };

  const handleBookmark = () => {
    setBookmarked((b) => !b);
    toast.success(bookmarked ? 'Bookmark removed' : 'Museum bookmarked!');
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center py-32">
          <LoadingSpinner size="lg" text="Loading museum..." />
        </div>
      </MainLayout>
    );
  }

  if (!museum) {
    return (
      <MainLayout>
        <div className="text-center py-32">
          <p className="text-gray-500 mb-4">Museum not found.</p>
          <Link to="/museums" className="btn-primary inline-block">Back to Museums</Link>
        </div>
      </MainLayout>
    );
  }

  const displayImages =
    museum.gallery?.length > 0 ? museum.gallery : sampleMuseum.gallery;

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Back link */}
        <Link
          to="/museums"
          className="inline-flex items-center gap-1.5 text-sm text-accent-500 hover:text-accent-700 mb-4 transition-colors"
        >
          <FiArrowLeft size={16} /> Back to Museums
        </Link>

        <Breadcrumb
          items={[
            { label: 'Museums', href: '/museums' },
            { label: museum.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main column ── */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image gallery */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="relative rounded-3xl overflow-hidden shadow-cultural-xl h-80 md:h-96 mb-3">
                <img
                  src={displayImages[activeImg]?.url || getMuseumPlaceholderImage(0)}
                  alt={displayImages[activeImg]?.caption || museum.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={handleBookmark}
                    className={`p-2.5 rounded-xl border-2 backdrop-blur-sm bg-white/80 transition-all ${
                      bookmarked
                        ? 'border-primary-400 text-accent-600'
                        : 'border-white/60 hover:border-primary-400'
                    }`}
                    aria-label="Bookmark museum"
                  >
                    <FiBookmark size={18} className={bookmarked ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2.5 rounded-xl border-2 border-white/60 hover:border-accent-400 backdrop-blur-sm bg-white/80 transition-all"
                    aria-label="Share museum"
                  >
                    <FiShare2 size={18} />
                  </button>
                </div>
              </div>
              {displayImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {displayImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImg === i
                          ? 'border-accent-500'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.caption || `Image ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* About */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 space-y-5"
            >
              <div>
                <h1 className="font-display font-bold text-3xl text-accent-700 mb-2">
                  {museum.name}
                </h1>
                <p className="flex items-center gap-1.5 text-gray-500 text-sm">
                  <FiMapPin size={14} className="text-primary-500" />
                  {museum.location?.address ||
                    `${museum.location?.district}, ${museum.location?.state}`}
                </p>
              </div>

              {museum.established && (
                <span className="badge badge-buff">Est. {museum.established}</span>
              )}

              <div>
                <h2 className="font-display font-semibold text-accent-700 text-xl mb-2">About</h2>
                <p className="text-gray-600 leading-relaxed">
                  {museum.about || museum.description}
                </p>
              </div>

              {/* Highlights */}
              {museum.highlights?.length > 0 && (
                <div>
                  <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">
                    Highlights
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {museum.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-400 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Facilities */}
              {museum.facilities?.length > 0 && (
                <div>
                  <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">
                    Facilities
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {museum.facilities.map((f) => (
                      <span key={f} className="badge badge-buff text-xs flex items-center gap-1.5">
                        <FiCamera size={11} /> {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Map */}
            {museum.location?.coordinates?.latitude && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">Location</h2>
                <InteractiveMap
                  markers={[
                    {
                      lat: museum.location.coordinates.latitude,
                      lng: museum.location.coordinates.longitude,
                      title: museum.name,
                      type: 'museum',
                    },
                  ]}
                  center={[
                    museum.location.coordinates.latitude,
                    museum.location.coordinates.longitude,
                  ]}
                  zoom={14}
                />
              </motion.div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-5">
            {/* Ticket prices */}
            {museum.ticketPrice && (
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-accent-700 mb-3">Entry Fee</h3>
                <div className="space-y-2 text-sm">
                  {museum.ticketPrice.free ? (
                    <p className="text-green-600 font-semibold">Free Entry</p>
                  ) : (
                    <>
                      {museum.ticketPrice.adult != null && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Adults</span>
                          <span className="font-medium text-charcoal">
                            ₹{museum.ticketPrice.adult}
                          </span>
                        </div>
                      )}
                      {museum.ticketPrice.child != null && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Children</span>
                          <span className="font-medium text-charcoal">
                            ₹{museum.ticketPrice.child}
                          </span>
                        </div>
                      )}
                      {museum.ticketPrice.foreign != null && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Foreign Nationals</span>
                          <span className="font-medium text-charcoal">
                            ₹{museum.ticketPrice.foreign}
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Opening hours */}
            {museum.openingHours && (
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-accent-700 mb-3 flex items-center gap-2">
                  <FiClock size={16} className="text-primary-500" /> Opening Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {typeof museum.openingHours === 'string' ? (
                    <p className="text-charcoal">{museum.openingHours}</p>
                  ) : (
                    <>
                      {museum.openingHours.weekdays && (
                        <div>
                          <p className="text-xs text-gray-500">Weekdays</p>
                          <p className="text-charcoal">{museum.openingHours.weekdays}</p>
                        </div>
                      )}
                      {museum.openingHours.weekends && (
                        <div>
                          <p className="text-xs text-gray-500">Weekends</p>
                          <p className="text-charcoal">{museum.openingHours.weekends}</p>
                        </div>
                      )}
                      {museum.openingHours.closed && (
                        <p className="text-xs text-red-500 mt-1">
                          Closed on {museum.openingHours.closed}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Contact */}
            {museum.contactInfo && (
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-accent-700 mb-3">Contact</h3>
                <div className="space-y-2 text-sm">
                  {museum.contactInfo.phone && (
                    <a
                      href={`tel:${museum.contactInfo.phone}`}
                      className="flex items-center gap-2 text-gray-600 hover:text-accent-600 transition-colors"
                    >
                      <FiPhone size={13} className="text-primary-500" />
                      {museum.contactInfo.phone}
                    </a>
                  )}
                  {museum.contactInfo.website && (
                    <a
                      href={museum.contactInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-accent-500 hover:text-accent-700 transition-colors"
                    >
                      <FiGlobe size={13} />
                      Official Website →
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Location summary */}
            {museum.location?.state && (
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-accent-700 mb-2">Location</h3>
                <p className="text-sm text-gray-600">
                  {museum.location.district}, {museum.location.state},{' '}
                  {museum.location.country}
                </p>
              </div>
            )}

            {/* Share */}
            <div className="glass-card p-5">
              <h3 className="font-display font-semibold text-accent-700 mb-3">Share</h3>
              <button
                onClick={handleShare}
                className="btn-primary w-full text-sm flex items-center justify-center gap-2"
              >
                <FiShare2 size={16} /> Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default MuseumDetail;
