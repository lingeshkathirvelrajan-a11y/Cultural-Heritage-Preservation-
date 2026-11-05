import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiSearch, FiFilter, FiMapPin, FiGrid, FiList,
  FiBookmark, FiHeart, FiEye, FiRefreshCw, FiInbox,
} from 'react-icons/fi';
import { heritageAPI, categoryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/layout/MainLayout';
import Pagination from '../components/common/Pagination';
import Breadcrumb from '../components/common/Breadcrumb';
import { SkeletonGrid } from '../components/common/SkeletonCard';
import { getHeritagePlaceholderImage, indianStates, truncateText } from '../utils/helpers';
import toast from 'react-hot-toast';

// ─── empty state ──────────────────────────────────────────────────────────────
const EmptyState = ({ search, onClear }) => (
  <div className="text-center py-20">
    <FiInbox size={52} className="text-gray-300 mx-auto mb-4" />
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">
      {search ? 'No results found' : 'No heritage sites yet'}
    </h3>
    <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">
      {search
        ? `No heritage sites matched "${search}". Try a different search term or clear your filters.`
        : 'Heritage sites will appear here once they are added and approved.'}
    </p>
    {search && (
      <button onClick={onClear} className="btn-secondary inline-flex items-center gap-2 text-sm">
        <FiRefreshCw size={14} /> Clear Filters
      </button>
    )}
  </div>
);

// ─── error state ──────────────────────────────────────────────────────────────
const ErrorState = ({ onRetry }) => (
  <div className="text-center py-20">
    <div className="text-5xl mb-4">⚠️</div>
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">
      Unable to load heritage sites
    </h3>
    <p className="text-gray-500 text-sm mb-6">
      There was a problem connecting to the server. Please check your connection and try again.
    </p>
    <button onClick={onRetry} className="btn-primary inline-flex items-center gap-2">
      <FiRefreshCw size={16} /> Try Again
    </button>
  </div>
);

// ─── main component ───────────────────────────────────────────────────────────
const Heritage = () => {
  const [heritages, setHeritages]     = useState([]);
  const [categories, setCategories]   = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [page, setPage]               = useState(1);
  const [totalPages, setTotalPages]   = useState(1);
  const [total, setTotal]             = useState(0);
  const [view, setView]               = useState('grid');
  const [showFilter, setShowFilter]   = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [filters, setFilters] = useState({
    search:      searchParams.get('search') || '',
    state:       '',
    category:    '',
    unescoStatus:'',
    sort:        '-createdAt',
  });

  // Fetch heritage list — independent state, no global cache
  const fetchData = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 12, ...filters };
      // Strip empty params so the backend doesn't misinterpret them
      Object.keys(params).forEach(k => { if (!params[k]) delete params[k]; });
      const { data } = await heritageAPI.getAll(params);
      if (signal?.aborted) return;
      setHeritages(data.data || []);
      setTotalPages(data.pages || 1);
      setTotal(data.total || 0);
    } catch (err) {
      if (signal?.aborted) return;
      setError(err);
      toast.error('Unable to load heritage sites. Please try again.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [page, filters]);

  // Clean up in-flight request when route changes or deps change
  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData]);

  // Categories — fetched once, independent
  useEffect(() => {
    categoryAPI.getAll({ type: 'heritage' })
      .then(r => setCategories(r.data.data || []))
      .catch(() => {});
  }, []);

  const handleFilterChange = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ search: '', state: '', category: '', unescoStatus: '', sort: '-createdAt' });
    setSearchParams({});
    setPage(1);
  };

  const handleBookmark = async (id, e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Please log in to bookmark'); return; }
    try {
      const { data } = await heritageAPI.toggleBookmark(id);
      toast.success(data.message);
    } catch { toast.error('Bookmark action failed'); }
  };

  const hasActiveFilters = filters.search || filters.state || filters.category || filters.unescoStatus;

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Heritage Sites' }]} />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="section-heading mb-2">Heritage Sites</h1>
            {!loading && !error && (
              <p className="text-gray-500 text-sm">
                {total > 0 ? `${total} site${total !== 1 ? 's' : ''} found` : 'Browse heritage sites'}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilter(f => !f)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-colors ${
                showFilter || hasActiveFilters
                  ? 'bg-accent-500 text-white border-accent-500'
                  : 'border-primary-200 text-charcoal hover:border-accent-400'
              }`}
            >
              <FiFilter size={15} /> Filters{hasActiveFilters ? ' •' : ''}
            </button>
            <button
              onClick={() => setView('grid')}
              className={`p-2.5 rounded-xl border-2 transition-colors ${view === 'grid' ? 'bg-accent-500 text-white border-accent-500' : 'border-primary-200 hover:border-accent-400'}`}
              aria-label="Grid view"
            >
              <FiGrid size={16} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-2.5 rounded-xl border-2 transition-colors ${view === 'list' ? 'bg-accent-500 text-white border-accent-500' : 'border-primary-200 hover:border-accent-400'}`}
              aria-label="List view"
            >
              <FiList size={16} />
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative mb-6">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="search"
            value={filters.search}
            onChange={e => handleFilterChange('search', e.target.value)}
            placeholder="Search by name, location, description..."
            className="input-field pl-12"
            aria-label="Search heritage sites"
          />
        </div>

        {/* Filter panel */}
        {showFilter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-cream-300 rounded-2xl p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border border-primary-200"
          >
            <select
              value={filters.state}
              onChange={e => handleFilterChange('state', e.target.value)}
              className="input-field text-sm"
              aria-label="Filter by state"
            >
              <option value="">All States</option>
              {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={filters.category}
              onChange={e => handleFilterChange('category', e.target.value)}
              className="input-field text-sm"
              aria-label="Filter by category"
            >
              <option value="">All Categories</option>
              {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <select
              value={filters.sort}
              onChange={e => handleFilterChange('sort', e.target.value)}
              className="input-field text-sm"
              aria-label="Sort by"
            >
              <option value="-createdAt">Newest First</option>
              <option value="createdAt">Oldest First</option>
              <option value="-views">Most Viewed</option>
              <option value="name">Name A–Z</option>
            </select>
          </motion.div>
        )}

        {/* ── Content states ─────────────────────────────────────────────── */}
        {loading && <SkeletonGrid count={9} />}

        {!loading && error && (
          <ErrorState onRetry={() => fetchData()} />
        )}

        {!loading && !error && heritages.length === 0 && (
          <EmptyState search={filters.search} onClear={clearFilters} />
        )}

        {!loading && !error && heritages.length > 0 && (
          <div className={view === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
          }>
            {heritages.map((item, i) =>
              view === 'grid' ? (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="heritage-card group"
                >
                  <Link to={`/heritage/${item._id}`}>
                    <div className="relative overflow-hidden h-52">
                      <img
                        src={item.images?.[0]?.url || getHeritagePlaceholderImage(i)}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      {item.unescoStatus && (
                        <span className="absolute top-3 left-3 bg-primary-400 text-accent-700 text-xs font-bold px-2.5 py-1 rounded-full">
                          UNESCO
                        </span>
                      )}
                      <button
                        onClick={e => handleBookmark(item._id, e)}
                        className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                        aria-label={`Bookmark ${item.name}`}
                      >
                        <FiBookmark size={14} className="text-accent-600" />
                      </button>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-accent-700 text-lg mb-1 line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                        <FiMapPin size={11} className="text-primary-500" />
                        {item.location?.district}, {item.location?.state}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {truncateText(item.description, 90)}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><FiEye size={12} />{item.views || 0}</span>
                        <span className="flex items-center gap-1"><FiHeart size={12} />{item.likes?.length || 0}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="heritage-card flex gap-4 p-4 group"
                >
                  <Link to={`/heritage/${item._id}`} className="flex gap-4 flex-1">
                    <img
                      src={item.images?.[0]?.url || getHeritagePlaceholderImage(i)}
                      alt={item.name}
                      className="w-28 h-24 object-cover rounded-xl flex-shrink-0"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-semibold text-accent-700 text-base line-clamp-1">
                          {item.name}
                        </h3>
                        {item.unescoStatus && <span className="badge badge-buff flex-shrink-0">UNESCO</span>}
                      </div>
                      <p className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <FiMapPin size={11} />{item.location?.district}, {item.location?.state}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                        {truncateText(item.description, 120)}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            )}
          </div>
        )}

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </MainLayout>
  );
};

export default Heritage;
