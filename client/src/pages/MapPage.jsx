import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiRefreshCw } from 'react-icons/fi';
import MainLayout from '../components/layout/MainLayout';
import InteractiveMap from '../components/map/InteractiveMap';
import Breadcrumb from '../components/common/Breadcrumb';
import { heritageAPI, museumAPI, festivalAPI } from '../services/api';

// Transform a backend heritage/museum/festival document into a map marker
const toMarker = (doc, type) => {
  const lat = doc.location?.coordinates?.latitude;
  const lng = doc.location?.coordinates?.longitude;
  if (!lat || !lng) return null;

  const link =
    type === 'heritage' ? `/heritage/${doc._id}` :
    type === 'museum'   ? `/museums/${doc._id}`  :
                          `/festivals/${doc._id}`;

  return {
    lat,
    lng,
    title:    doc.name,
    subtitle: doc.location?.state || doc.location?.city || '',
    type,
    link,
  };
};

const filterOptions = [
  { label: 'All',      value: 'all',     icon: '🗺️' },
  { label: 'Heritage', value: 'heritage', icon: '🏛️' },
  { label: 'Museums',  value: 'museum',   icon: '🏛' },
  { label: 'Festivals',value: 'festival', icon: '🎉' },
];

const MapPage = () => {
  const [markers, setMarkers]         = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch]           = useState('');

  // Load real data from all three APIs on mount
  useEffect(() => {
    let cancelled = false;

    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch up to 50 items per type — enough for a map
        const [hRes, mRes, fRes] = await Promise.allSettled([
          heritageAPI.getAll({ limit: 50, sort: '-views' }),
          museumAPI.getAll({ limit: 50 }),
          festivalAPI.getAll({ limit: 50 }),
        ]);

        if (cancelled) return;

        const heritageMarkers =
          hRes.status === 'fulfilled'
            ? (hRes.value.data.data || []).map(d => toMarker(d, 'heritage')).filter(Boolean)
            : [];

        const museumMarkers =
          mRes.status === 'fulfilled'
            ? (mRes.value.data.data || []).map(d => toMarker(d, 'museum')).filter(Boolean)
            : [];

        const festivalMarkers =
          fRes.status === 'fulfilled'
            ? (fRes.value.data.data || []).map(d => toMarker(d, 'festival')).filter(Boolean)
            : [];

        setMarkers([...heritageMarkers, ...museumMarkers, ...festivalMarkers]);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchAll();
    return () => { cancelled = true; };
  }, []);

  const filtered = markers.filter(m => {
    const matchType   = activeFilter === 'all' || m.type === activeFilter;
    const matchSearch = !search ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.subtitle.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Interactive Map' }]} />
        <div className="mb-6">
          <h1 className="section-heading mb-1">Interactive Heritage Map</h1>
          <p className="text-gray-500 text-sm">Explore heritage sites, museums, and festivals across India</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search on map..."
              className="input-field pl-11 text-sm"
              aria-label="Search map"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {filterOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setActiveFilter(opt.value)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === opt.value
                    ? 'bg-accent-500 text-white shadow-md'
                    : 'bg-cream-300 border border-primary-200 text-charcoal hover:bg-primary-100'
                }`}
              >
                <span>{opt.icon}</span>
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Loading overlay */}
        {loading && (
          <div className="glass-card p-8 text-center mb-5">
            <div className="inline-block w-8 h-8 border-2 border-accent-400 border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-gray-500 text-sm">Loading map data…</p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="glass-card p-8 text-center mb-5">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="text-gray-600 mb-4">Unable to load map data. Please try again.</p>
            <button
              onClick={() => { setError(null); setLoading(true); }}
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <FiRefreshCw size={14} /> Retry
            </button>
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            {/* Map */}
            <div className="lg:col-span-3">
              <InteractiveMap
                markers={filtered}
                center={[22, 78.9629]}
                zoom={5}
                height="600px"
              />
            </div>

            {/* Sidebar list */}
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              <p className="text-xs text-gray-500 font-medium px-1">
                {filtered.length} location{filtered.length !== 1 ? 's' : ''} found
              </p>

              {filtered.length === 0 && (
                <div className="glass-card p-6 text-center text-gray-400 text-sm">
                  No locations match your filter.
                </div>
              )}

              {filtered.map((m, i) => (
                <motion.div
                  key={`${m.type}-${m.title}-${i}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass-card p-3 hover:shadow-cultural-lg transition-all"
                >
                  {/* Link to the actual detail page using real MongoDB ID */}
                  <Link to={m.link} className="flex items-start gap-2.5">
                    <span className="text-lg flex-shrink-0">
                      {m.type === 'museum' ? '🏛' : m.type === 'festival' ? '🎉' : '🏛️'}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-accent-700 text-sm truncate">{m.title}</p>
                      <p className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                        <FiMapPin size={10} /> {m.subtitle}
                      </p>
                      <span className={`mt-1 inline-block text-xs px-2 py-0.5 rounded-full capitalize ${
                        m.type === 'heritage' ? 'bg-primary-100 text-accent-600' :
                        m.type === 'museum'   ? 'bg-blue-100 text-blue-600' :
                                                'bg-orange-100 text-orange-600'
                      }`}>
                        {m.type}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default MapPage;
