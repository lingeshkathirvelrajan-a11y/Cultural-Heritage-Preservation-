import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiSearch, FiArrowRight, FiRefreshCw, FiInbox } from 'react-icons/fi';
import { museumAPI } from '../services/api';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';
import Pagination from '../components/common/Pagination';
import { SkeletonGrid } from '../components/common/SkeletonCard';
import { getMuseumPlaceholderImage, truncateText, indianStates } from '../utils/helpers';
import toast from 'react-hot-toast';

const EmptyState = ({ search }) => (
  <div className="text-center py-20">
    <FiInbox size={52} className="text-gray-300 mx-auto mb-4" />
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">
      {search ? 'No museums found' : 'No museums yet'}
    </h3>
    <p className="text-gray-500 text-sm max-w-sm mx-auto">
      {search
        ? `No museums matched "${search}". Try a different search term.`
        : 'Museums will appear here once they are added and approved.'}
    </p>
  </div>
);

const ErrorState = ({ onRetry }) => (
  <div className="text-center py-20">
    <div className="text-5xl mb-4">⚠️</div>
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">Unable to load museums</h3>
    <p className="text-gray-500 text-sm mb-6">There was a problem connecting to the server.</p>
    <button onClick={onRetry} className="btn-primary inline-flex items-center gap-2">
      <FiRefreshCw size={16} /> Try Again
    </button>
  </div>
);

const Museums = () => {
  const [museums, setMuseums]         = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [search, setSearch]           = useState('');
  const [state, setState]             = useState('');
  const [page, setPage]               = useState(1);
  const [totalPages, setTotalPages]   = useState(1);
  const [total, setTotal]             = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchMuseums = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { page, limit: 9 };
        if (search) params.search = search;
        if (state)  params['location.state'] = state;
        const { data } = await museumAPI.getAll(params);
        if (cancelled) return;
        setMuseums(data.data || []);
        setTotalPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch (err) {
        if (cancelled) return;
        setError(err);
        toast.error('Unable to load museums. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchMuseums();
    return () => { cancelled = true; };
  }, [page, search, state]);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Museums' }]} />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="section-heading mb-1">Museums</h1>
            <p className="text-gray-500 text-sm">
              {!loading && !error && total > 0
                ? `${total} museum${total !== 1 ? 's' : ''} found`
                : 'Explore India\'s finest museums and cultural institutions'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="search"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search museums..."
              className="input-field pl-11 text-sm"
              aria-label="Search museums"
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
        {!loading && !error && museums.length === 0 && <EmptyState search={search} />}
        {!loading && !error && museums.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {museums.map((museum, i) => (
              <motion.div
                key={museum._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="heritage-card group"
              >
                <Link to={`/museums/${museum._id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={museum.gallery?.[0]?.url || getMuseumPlaceholderImage(i)}
                      alt={museum.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-accent-700 text-base mb-1 line-clamp-1">
                      {museum.name}
                    </h3>
                    <p className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <FiMapPin size={11} className="text-primary-500" />
                      {museum.location?.district}, {museum.location?.state}
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {truncateText(museum.description, 90)}
                    </p>
                    <div className="flex items-center justify-between">
                      {museum.ticketPrice?.adult != null && (
                        <span className="text-xs font-medium text-accent-600 bg-primary-100 px-2.5 py-1 rounded-full">
                          ₹{museum.ticketPrice.adult} entry
                        </span>
                      )}
                      {museum.ticketPrice?.free && (
                        <span className="text-xs font-medium text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                          Free Entry
                        </span>
                      )}
                      <span className="text-xs text-accent-500 font-medium flex items-center gap-1 ml-auto">
                        Explore <FiArrowRight size={12} />
                      </span>
                    </div>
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

export default Museums;
