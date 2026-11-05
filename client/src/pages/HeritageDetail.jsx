import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiMapPin, FiCalendar, FiEye, FiHeart, FiBookmark,
  FiShare2, FiStar, FiArrowLeft, FiRefreshCw,
} from 'react-icons/fi';
import { heritageAPI, commentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';
import LoadingSpinner from '../components/common/LoadingSpinner';
import InteractiveMap from '../components/map/InteractiveMap';
import { formatDate, getAvatarUrl, formatDateRelative } from '../utils/helpers';
import toast from 'react-hot-toast';

// ─── error / not-found states ─────────────────────────────────────────────────
const NotFoundState = () => (
  <MainLayout>
    <div className="max-w-3xl mx-auto px-4 py-32 text-center">
      <div className="text-6xl mb-4">🏛️</div>
      <h2 className="font-display font-bold text-2xl text-accent-700 mb-3">Heritage Site Not Found</h2>
      <p className="text-gray-500 mb-8">
        This heritage site does not exist or may have been removed.
      </p>
      <Link to="/heritage" className="btn-primary inline-flex items-center gap-2">
        <FiArrowLeft size={16} /> Back to Heritage Sites
      </Link>
    </div>
  </MainLayout>
);

const ErrorState = ({ onRetry }) => (
  <MainLayout>
    <div className="max-w-3xl mx-auto px-4 py-32 text-center">
      <div className="text-5xl mb-4">⚠️</div>
      <h2 className="font-display font-bold text-2xl text-accent-700 mb-3">Unable to Load Heritage Site</h2>
      <p className="text-gray-500 mb-8">
        There was a problem connecting to the server. Please try again.
      </p>
      <div className="flex items-center justify-center gap-3">
        <button onClick={onRetry} className="btn-primary inline-flex items-center gap-2">
          <FiRefreshCw size={16} /> Try Again
        </button>
        <Link to="/heritage" className="btn-secondary inline-flex items-center gap-2">
          <FiArrowLeft size={16} /> Back to Heritage
        </Link>
      </div>
    </div>
  </MainLayout>
);

// ─── main component ───────────────────────────────────────────────────────────
const HeritageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // All state is LOCAL to this component — nothing persists globally
  const [heritage, setHeritage]         = useState(null);
  const [comments, setComments]         = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [notFound, setNotFound]         = useState(false);
  const [activeImg, setActiveImg]       = useState(0);
  const [liked, setLiked]               = useState(false);
  const [bookmarked, setBookmarked]     = useState(false);
  const [commentText, setCommentText]   = useState('');
  const [rating, setRating]             = useState(0);
  const [hoverRating, setHoverRating]   = useState(0);
  const [submitting, setSubmitting]     = useState(false);
  const { isAuthenticated } = useAuth();

  // Fetch the heritage record for the current :id.
  // On every id change: reset ALL local state first, then fetch fresh data.
  useEffect(() => {
    // Guard: don't fetch if id looks obviously wrong
    if (!id) return;

    let cancelled = false;

    const fetchHeritage = async () => {
      // Reset all stale state before fetching the new record
      setHeritage(null);
      setComments([]);
      setLoading(true);
      setError(null);
      setNotFound(false);
      setActiveImg(0);
      setLiked(false);
      setBookmarked(false);

      try {
        const { data } = await heritageAPI.getById(id);
        if (cancelled) return;
        if (!data?.data) { setNotFound(true); return; }
        setHeritage(data.data);
      } catch (err) {
        if (cancelled) return;
        const status = err?.response?.status;
        if (status === 404 || status === 400) {
          setNotFound(true);
        } else {
          setError(err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    const fetchComments = async () => {
      try {
        const { data } = await commentAPI.getAll({ heritage: id });
        if (!cancelled) setComments(data.data || []);
      } catch {}
    };

    fetchHeritage();
    fetchComments();

    // Cleanup: mark cancelled so no setState fires after unmount / id change
    return () => { cancelled = true; };
  }, [id]); // Re-run whenever the route :id changes

  const handleLike = async () => {
    if (!isAuthenticated) { toast.error('Please log in to like'); return; }
    try {
      await heritageAPI.toggleLike(id);
      setLiked(l => !l);
    } catch { toast.error('Action failed'); }
  };

  const handleBookmark = async () => {
    if (!isAuthenticated) { toast.error('Please log in to bookmark'); return; }
    try {
      const { data } = await heritageAPI.toggleBookmark(id);
      setBookmarked(b => !b);
      toast.success(data.message);
    } catch { toast.error('Action failed'); }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied!');
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    if (!isAuthenticated) { toast.error('Please log in to comment'); return; }
    setSubmitting(true);
    try {
      const { data } = await commentAPI.create({ heritage: id, text: commentText, rating: rating || undefined });
      setComments(prev => [data.data, ...prev]);
      setCommentText('');
      setRating(0);
      toast.success('Review submitted!');
    } catch { toast.error('Failed to submit review'); }
    finally { setSubmitting(false); }
  };

  // ── Render states ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center py-32">
          <LoadingSpinner size="lg" text="Loading heritage site..." />
        </div>
      </MainLayout>
    );
  }
  if (notFound) return <NotFoundState />;
  if (error)    return <ErrorState onRetry={() => { setError(null); setLoading(true); }} />;
  if (!heritage) return <NotFoundState />;

  const displayImages = heritage.images?.length > 0 ? heritage.images : [];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm text-accent-500 hover:text-accent-700 mb-4 transition-colors"
        >
          <FiArrowLeft size={16} /> Back
        </button>
        <Breadcrumb
          items={[
            { label: 'Heritage Sites', href: '/heritage' },
            { label: heritage.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main ── */}
          <div className="lg:col-span-2 space-y-8">

            {/* Image gallery */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="relative rounded-3xl overflow-hidden shadow-cultural-xl h-80 md:h-96 mb-3 bg-cream-300">
                {displayImages.length > 0 ? (
                  <img
                    src={displayImages[activeImg]?.url}
                    alt={displayImages[activeImg]?.caption || heritage.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">🏛️</div>
                )}
                {heritage.unescoStatus && (
                  <span className="absolute top-4 left-4 bg-primary-400 text-accent-700 font-bold px-3 py-1.5 rounded-full text-sm">
                    🏛 UNESCO World Heritage
                  </span>
                )}
              </div>
              {displayImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {displayImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImg === i ? 'border-accent-500' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.url} alt={img.caption || `Image ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Info card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="glass-card p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="font-display font-bold text-3xl text-accent-700 mb-2">{heritage.name}</h1>
                  <p className="flex items-center gap-1.5 text-gray-500 text-sm">
                    <FiMapPin size={14} className="text-primary-500" />
                    {heritage.location?.address || `${heritage.location?.district}, ${heritage.location?.state}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleLike}
                    className={`p-2.5 rounded-xl border-2 transition-all ${liked ? 'bg-red-50 border-red-200 text-red-500' : 'border-primary-200 hover:border-red-300'}`}
                    aria-label="Like heritage site"
                  >
                    <FiHeart size={18} className={liked ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={handleBookmark}
                    className={`p-2.5 rounded-xl border-2 transition-all ${bookmarked ? 'bg-primary-50 border-primary-400 text-accent-600' : 'border-primary-200 hover:border-primary-400'}`}
                    aria-label="Bookmark heritage site"
                  >
                    <FiBookmark size={18} className={bookmarked ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2.5 rounded-xl border-2 border-primary-200 hover:border-accent-400 transition-all"
                    aria-label="Share heritage site"
                  >
                    <FiShare2 size={18} />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-sm">
                <span className="flex items-center gap-1.5 text-gray-500"><FiEye size={14} />{heritage.views || 0} views</span>
                <span className="flex items-center gap-1.5 text-gray-500"><FiHeart size={14} />{heritage.likes?.length || 0} likes</span>
                {heritage.averageRating > 0 && (
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <FiStar size={14} className="text-yellow-400" />
                    {heritage.averageRating} ({heritage.totalRatings} reviews)
                  </span>
                )}
                {heritage.constructionYear && (
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <FiCalendar size={14} />
                    Built: {heritage.constructionYear < 0
                      ? `${Math.abs(heritage.constructionYear)} BCE`
                      : heritage.constructionYear}
                  </span>
                )}
              </div>

              {heritage.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {heritage.tags.map(tag => (
                    <span key={tag} className="badge badge-buff">{tag}</span>
                  ))}
                </div>
              )}

              <div>
                <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">About</h2>
                <p className="text-gray-600 leading-relaxed">{heritage.description}</p>
              </div>

              {heritage.history && (
                <div>
                  <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">History</h2>
                  <p className="text-gray-600 leading-relaxed">{heritage.history}</p>
                </div>
              )}

              {heritage.architecture && (
                <div>
                  <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">Architecture</h2>
                  <p className="text-gray-600 leading-relaxed">{heritage.architecture}</p>
                </div>
              )}
            </motion.div>

            {/* Map */}
            {heritage.location?.coordinates?.latitude && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
                <h2 className="font-display font-semibold text-accent-700 text-xl mb-3">Location</h2>
                <InteractiveMap
                  markers={[{
                    lat: heritage.location.coordinates.latitude,
                    lng: heritage.location.coordinates.longitude,
                    title: heritage.name,
                    type: 'heritage',
                  }]}
                  center={[heritage.location.coordinates.latitude, heritage.location.coordinates.longitude]}
                  zoom={13}
                />
              </motion.div>
            )}

            {/* Comments */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <h2 className="font-display font-semibold text-accent-700 text-xl mb-5">Reviews & Comments</h2>

              {isAuthenticated && (
                <form onSubmit={submitComment} className="mb-6 bg-cream-300 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <button
                        key={s}
                        type="button"
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(s)}
                        aria-label={`Rate ${s} stars`}
                      >
                        <FiStar
                          size={20}
                          className={s <= (hoverRating || rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-gray-500 ml-2">
                      {rating > 0 ? `${rating} star${rating > 1 ? 's' : ''}` : 'Rate this site'}
                    </span>
                  </div>
                  <textarea
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    placeholder="Share your experience..."
                    rows={3}
                    className="input-field resize-none"
                    maxLength={1000}
                    aria-label="Write a review"
                  />
                  <button
                    type="submit"
                    disabled={submitting || !commentText.trim()}
                    className="btn-primary text-sm py-2 px-5"
                  >
                    {submitting ? 'Submitting…' : 'Post Review'}
                  </button>
                </form>
              )}

              <div className="space-y-4">
                {comments.length === 0 ? (
                  <p className="text-gray-400 text-sm text-center py-6">
                    No reviews yet. {isAuthenticated ? 'Be the first to review!' : 'Log in to leave a review.'}
                  </p>
                ) : (
                  comments.map(c => (
                    <div key={c._id} className="flex gap-3 pb-4 border-b border-primary-100 last:border-0">
                      <img
                        src={getAvatarUrl(c.user?.avatar, c.user?.name)}
                        alt={c.user?.name}
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-sm text-charcoal">{c.user?.name}</p>
                          {c.rating > 0 && (
                            <div className="flex">
                              {[...Array(c.rating)].map((_, i) => (
                                <FiStar key={i} size={11} className="text-yellow-400 fill-current" />
                              ))}
                            </div>
                          )}
                          <p className="text-xs text-gray-400 ml-auto">{formatDateRelative(c.createdAt)}</p>
                        </div>
                        <p className="text-sm text-gray-600">{c.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-5">
            {/* Visit info */}
            <div className="glass-card p-5 space-y-4">
              <h3 className="font-display font-semibold text-accent-700">Visit Information</h3>
              {heritage.openingHours && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Opening Hours</p>
                  <p className="text-sm text-charcoal">{heritage.openingHours}</p>
                </div>
              )}
              {heritage.entryFee && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Entry Fee</p>
                  <p className="text-sm text-charcoal">{heritage.entryFee}</p>
                </div>
              )}
              {heritage.location?.state && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Location</p>
                  <p className="text-sm text-charcoal">
                    {heritage.location.district}, {heritage.location.state}, {heritage.location.country}
                  </p>
                </div>
              )}
              {heritage.contactInfo?.website && (
                <a
                  href={heritage.contactInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-accent-500 hover:text-accent-700 transition-colors"
                >
                  Official Website →
                </a>
              )}
            </div>

            {/* Nearby */}
            {heritage.nearbyAttractions?.length > 0 && (
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-accent-700 mb-3">Nearby Attractions</h3>
                <ul className="space-y-2">
                  {heritage.nearbyAttractions.map(a => (
                    <li key={a} className="flex items-center gap-2 text-sm text-gray-600">
                      <FiMapPin size={12} className="text-primary-500" />{a}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Author */}
            {heritage.author && (
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-accent-700 mb-3">Submitted By</h3>
                <div className="flex items-center gap-3">
                  <img
                    src={getAvatarUrl(heritage.author?.avatar, heritage.author?.name)}
                    alt={heritage.author?.name}
                    className="w-10 h-10 rounded-full border-2 border-primary-300"
                  />
                  <div>
                    <p className="font-medium text-sm text-charcoal">{heritage.author?.name}</p>
                    <p className="text-xs text-gray-500">{formatDate(heritage.createdAt)}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Share */}
            <div className="glass-card p-5">
              <h3 className="font-display font-semibold text-accent-700 mb-3">Share This Site</h3>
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

export default HeritageDetail;
