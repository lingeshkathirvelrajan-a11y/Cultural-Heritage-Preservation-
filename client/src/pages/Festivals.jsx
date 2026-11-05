import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiSearch, FiRefreshCw, FiInbox } from 'react-icons/fi';
import { festivalAPI } from '../services/api';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';
import Pagination from '../components/common/Pagination';
import { SkeletonGrid } from '../components/common/SkeletonCard';
import { getFestivalPlaceholderImage, truncateText, indianStates } from '../utils/helpers';
import toast from 'react-hot-toast';

const EmptyState = ({ search }) => (
  <div className="text-center py-20">
    <FiInbox size={52} className="text-gray-300 mx-auto mb-4" />
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">
      {search ? 'No festivals found' : 'No festivals yet'}
    </h3>
    <p className="text-gray-500 text-sm max-w-sm mx-auto">
      {search
        ? `No festivals matched "${search}". Try a different search term.`
        : 'Festivals will appear here once they are added and approved.'}
    </p>
  </div>
);

const ErrorState = ({ onRetry }) => (
  <div className="text-center py-20">
    <div className="text-5xl mb-4">⚠️</div>
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">Unable to load festivals</h3>
    <p className="text-gray-500 text-sm mb-6">There was a problem connecting to the server.</p>
    <button onClick={onRetry} className="btn-primary inline-flex items-center gap-2">
      <FiRefreshCw size={16} /> Try Again
    </button>
  </div>
);

const Festivals = () => {
  const [festivals, setFestivals]     = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [search, setSearch]           = useState('');
  const [state, setState]             = useState('');
  const [page, setPage]               = useState(1);
  const [totalPages, setTotalPages]   = useState(1);
  const [total, setTotal]             = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchFestivals = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { page, limit: 9 };
        if (search) params.search = search;
        if (state)  params['location.state'] = state;
        const { data } = await festivalAPI.getAll(params);
        if (cancelled) return;
        setFestivals(data.data || []);
        setTotalPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch (err) {
        if (cancelled) return;
        setError(err);
        toast.error('Unable to load festivals. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchFestivals();
    return () => { cancelled = true; };
  }, [page, search, state]);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Festivals' }]} />
        <div className="mb-8">
          <h1 className="section-heading mb-1">Cultural Festivals</h1>
          <p className="text-gray-500 text-sm">
            {!loading && !error && total > 0
              ? `${total} festival${total !== 1 ? 's' : ''} found`
              : 'Discover India\'s vibrant festivals, traditions and celebrations'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="search"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search festivals..."
              className="input-field pl-11 text-sm"
              aria-label="Search festivals"
            />
          </div>
          <select
            value={state}
            onChange={e => { setState(e.target.value); setPage(1); }}
            className="input-field text-sm"
            aria-label="Filter by state"
          >
            <option value="">All States</option>
            {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {loading && <SkeletonGrid count={6} />}
        {!loading && error && <ErrorState onRetry={() => { setError(null); setPage(1); }} />}
        {!loading && !error && festivals.length === 0 && <EmptyState search={search} />}
        {!loading && !error && festivals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {festivals.map((festival, i) => (
              <motion.div
                key={festival._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="heritage-card group overflow-hidden"
              >
                <Link to={`/festivals/${festival._id}`}>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={festival.gallery?.[0]?.url || getFestivalPlaceholderImage(i)}
                      alt={festival.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-display font-bold text-xl">{festival.name}</h3>
                      <p className="flex items-center gap-1 text-xs opacity-80">
                        <FiMapPin size={11} />
                        {festival.location?.state || 'Pan India'}
                      </p>
                    </div>
                    {festival.date?.startDate && (
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-2.5 py-1.5 text-center">
                        <p className="text-xs font-bold text-accent-700">
                          {new Date(festival.date.startDate).toLocaleDateString('en-IN', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {truncateText(festival.description, 90)}
                    </p>
                    {festival.culturalPractices?.dance?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {festival.culturalPractices.dance.slice(0, 3).map(d => (
                          <span key={d} className="badge badge-buff text-xs">{d}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </MainLayout>
  );
};

export default Festivals;
