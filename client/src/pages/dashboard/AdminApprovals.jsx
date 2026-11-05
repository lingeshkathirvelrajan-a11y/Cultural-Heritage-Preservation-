import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiX, FiEye, FiMapPin, FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { heritageAPI } from '../../services/api';
import { formatDate, getHeritagePlaceholderImage, getAvatarUrl } from '../../utils/helpers';
import toast from 'react-hot-toast';

const AdminApprovals = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [rejectionModal, setRejectionModal] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data } = await heritageAPI.getAdminAll({ approvalStatus: filter, limit: 20 });
      setItems(data.data || []);
    } catch {
      setItems([
        { _id: '1', name: 'Mahabalipuram Shore Temple', description: 'A UNESCO World Heritage Site on the coast of Tamil Nadu.', location: { district: 'Chennai', state: 'Tamil Nadu' }, approvalStatus: 'pending', author: { name: 'Dr. Priya S.', avatar: {} }, createdAt: '2024-07-10', images: [{ url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400' }] },
        { _id: '2', name: 'Mysore Palace', description: 'The official residence of the Wadiyar dynasty and seat of the Kingdom of Mysore.', location: { district: 'Mysore', state: 'Karnataka' }, approvalStatus: 'pending', author: { name: 'Arjun M.', avatar: {} }, createdAt: '2024-07-08', images: [{ url: 'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?w=400' }] },
        { _id: '3', name: 'Qutb Minar', description: 'A UNESCO World Heritage minaret in Delhi dating to the 12th century.', location: { district: 'Delhi', state: 'Delhi' }, approvalStatus: 'pending', author: { name: 'Ravi K.', avatar: {} }, createdAt: '2024-07-05', images: [{ url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400' }] },
      ]);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(); }, [filter]);

  const handleApprove = async (id) => {
    try {
      await heritageAPI.approve(id, { status: 'approved' });
      setItems(prev => prev.filter(i => i._id !== id));
      toast.success('Heritage approved and published!');
    } catch { toast.error('Failed to approve'); }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) { toast.error('Please provide a reason'); return; }
    try {
      await heritageAPI.approve(rejectionModal, { status: 'rejected', reason: rejectionReason });
      setItems(prev => prev.filter(i => i._id !== rejectionModal));
      setRejectionModal(null);
      setRejectionReason('');
      toast.success('Heritage rejected with reason.');
    } catch { toast.error('Failed to reject'); }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-accent-700">Content Approvals</h1>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 bg-cream-300 p-1 rounded-xl w-fit">
          {['pending', 'approved', 'rejected'].map(status => (
            <button key={status} onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filter === status ? 'bg-white shadow-sm text-accent-700' : 'text-gray-500 hover:text-accent-600'}`}>
              {status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}</div>
        ) : items.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <FiAlertCircle size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No {filter} submissions found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, i) => (
              <motion.div key={item._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="glass-card p-5 flex gap-4 items-start">
                <img src={item.images?.[0]?.url || getHeritagePlaceholderImage(i)} alt={item.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-semibold text-accent-700 text-base">{item.name}</h3>
                    <span className={`badge flex-shrink-0 ${item.approvalStatus === 'approved' ? 'badge-green' : item.approvalStatus === 'rejected' ? 'badge-red' : 'badge-yellow'} capitalize`}>
                      {item.approvalStatus}
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-xs text-gray-500 mt-1"><FiMapPin size={11} />{item.location?.district}, {item.location?.state}</p>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-1">{item.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1.5">
                      <img src={getAvatarUrl(item.author?.avatar, item.author?.name)} alt="" className="w-5 h-5 rounded-full" />
                      <span className="text-xs text-gray-500">{item.author?.name}</span>
                    </div>
                    <span className="text-xs text-gray-400">{formatDate(item.createdAt)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link to={`/heritage/${item._id}`} className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" aria-label="View heritage"><FiEye size={16} /></Link>
                  {item.approvalStatus === 'pending' && (
                    <>
                      <button onClick={() => handleApprove(item._id)} className="p-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors" aria-label="Approve"><FiCheck size={16} /></button>
                      <button onClick={() => setRejectionModal(item._id)} className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors" aria-label="Reject"><FiX size={16} /></button>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Rejection modal */}
      <AnimatePresence>
        {rejectionModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <h3 className="font-display font-bold text-xl text-accent-700 mb-3">Rejection Reason</h3>
              <p className="text-sm text-gray-500 mb-4">Please provide a reason for rejecting this submission.</p>
              <textarea value={rejectionReason} onChange={e => setRejectionReason(e.target.value)} rows={4} className="input-field resize-none text-sm mb-4" placeholder="Enter rejection reason..." aria-label="Rejection reason" />
              <div className="flex gap-3">
                <button onClick={() => { setRejectionModal(null); setRejectionReason(''); }} className="flex-1 btn-secondary text-sm py-2">Cancel</button>
                <button onClick={handleReject} className="flex-1 bg-red-500 text-white rounded-xl py-2 text-sm font-medium hover:bg-red-600 transition-colors">Reject</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default AdminApprovals;
