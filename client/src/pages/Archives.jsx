import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FiSearch, FiDownload, FiFileText, FiImage, FiFilm,
  FiMusic, FiBook, FiEye, FiRefreshCw, FiInbox,
} from 'react-icons/fi';
import { archiveAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';
import Pagination from '../components/common/Pagination';
import { truncateText } from '../utils/helpers';
import toast from 'react-hot-toast';

const typeIcons = {
  document: <FiFileText />, pdf: <FiFileText />, image: <FiImage />,
  video: <FiFilm />, audio: <FiMusic />, manuscript: <FiBook />,
  book: <FiBook />, research: <FiBook />,
};
const typeColors = {
  document: 'bg-blue-100 text-blue-700', pdf: 'bg-red-100 text-red-700',
  image: 'bg-green-100 text-green-700', video: 'bg-purple-100 text-purple-700',
  audio: 'bg-yellow-100 text-yellow-700', manuscript: 'bg-amber-100 text-amber-700',
  book: 'bg-orange-100 text-orange-700', research: 'bg-teal-100 text-teal-700',
};
const archiveTypes = ['document', 'manuscript', 'book', 'research', 'pdf', 'audio', 'video', 'image'];

const EmptyState = ({ search }) => (
  <div className="text-center py-20">
    <FiInbox size={52} className="text-gray-300 mx-auto mb-4" />
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">
      {search ? 'No archives found' : 'No archives yet'}
    </h3>
    <p className="text-gray-500 text-sm max-w-sm mx-auto">
      {search
        ? `No archive items matched "${search}". Try a different search term.`
        : 'Archive documents will appear here once they are added and approved.'}
    </p>
  </div>
);

const ErrorState = ({ onRetry }) => (
  <div className="text-center py-20">
    <div className="text-5xl mb-4">⚠️</div>
    <h3 className="font-display font-semibold text-accent-700 text-xl mb-2">Unable to load archives</h3>
    <p className="text-gray-500 text-sm mb-6">There was a problem connecting to the server.</p>
    <button onClick={onRetry} className="btn-primary inline-flex items-center gap-2">
      <FiRefreshCw size={16} /> Try Again
    </button>
  </div>
);

const Archives = () => {
  const [archives, setArchives]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [search, setSearch]           = useState('');
  const [type, setType]               = useState('');
  const [page, setPage]               = useState(1);
  const [totalPages, setTotalPages]   = useState(1);
  const [total, setTotal]             = useState(0);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    let cancelled = false;
    const fetchArchives = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { page, limit: 9 };
        if (search) params.search = search;
        if (type)   params.type   = type;
        const { data } = await archiveAPI.getAll(params);
        if (cancelled) return;
        setArchives(data.data || []);
        setTotalPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch (err) {
        if (cancelled) return;
        setError(err);
        toast.error('Unable to load archives. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchArchives();
    return () => { cancelled = true; };
  }, [page, search, type]);

  const handleDownload = async (id) => {
    if (!isAuthenticated) { toast.error('Please log in to download'); return; }
    try {
      const { data } = await archiveAPI.download(id);
      if (data.downloadUrl) {
        window.open(data.downloadUrl, '_blank');
      } else {
        toast.error('Download URL not available');
      }
    } catch { toast.error('Download failed'); }
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Digital Archives' }]} />
        <div className="mb-8">
          <h1 className="section-heading mb-1">Digital Archives</h1>
          <p className="text-gray-500 text-sm">
            {!loading && !error && total > 0
              ? `${total} archive item${total !== 1 ? 's' : ''} found`
              : 'Explore historical documents, manuscripts, research papers and multimedia archives'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="search"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search archives..."
              className="input-field pl-11 text-sm"
              aria-label="Search archives"
            />
          </div>
          <select
            value={type}
            onChange={e => { setType(e.target.value); setPage(1); }}
            className="input-field text-sm"
            aria-label="Filter by type"
          >
            <option value="">All Types</option>
            {archiveTypes.map(t => (
              <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton h-52 rounded-2xl" />
            ))}
          </div>
        )}
        {!loading && error && <ErrorState onRetry={() => { setError(null); setPage(1); }} />}
        {!loading && !error && archives.length === 0 && <EmptyState search={search} />}
        {!loading && !error && archives.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {archives.map((item, i) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="heritage-card p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${typeColors[item.type] || 'bg-gray-100 text-gray-700'}`}>
                    {typeIcons[item.type] || <FiFileText />}
                  </div>
                  <span className={`badge ${typeColors[item.type] || 'badge-buff'} capitalize`}>{item.type}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-accent-700 text-base mb-1.5">{item.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{truncateText(item.description, 100)}</p>
                  {item.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {item.tags.slice(0, 3).map(t => (
                        <span key={t} className="badge badge-buff text-xs">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-primary-100">
                  <span className="flex items-center gap-1"><FiEye size={11} />{item.views || 0}</span>
                  <span className="flex items-center gap-1"><FiDownload size={11} />{item.downloads || 0}</span>
                  <span>{item.author?.name}</span>
                </div>
                <button
                  onClick={() => handleDownload(item._id)}
                  className="flex items-center justify-center gap-2 w-full py-2 bg-cream-300 hover:bg-primary-100 border border-primary-200 text-accent-600 text-sm font-medium rounded-xl transition-colors"
                >
                  <FiDownload size={14} /> Download
                </button>
              </motion.div>
            ))}
          </div>
        )}

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </MainLayout>
  );
};

export default Archives;
