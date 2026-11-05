import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiEye, FiPlus, FiMapPin } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { heritageAPI } from '../../services/api';
import { formatDate, getHeritagePlaceholderImage } from '../../utils/helpers';
import toast from 'react-hot-toast';

const MySubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const { data } = await heritageAPI.getMySubmissions();
      setSubmissions(data.data || []);
    } catch {
      setSubmissions([
        { _id: '1', name: 'Mahabalipuram Shore Temple', approvalStatus: 'pending', location: { district: 'Chennai', state: 'Tamil Nadu' }, createdAt: '2024-07-01', views: 120, images: [{ url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400' }] },
        { _id: '2', name: 'Brihadeeswarar Temple', approvalStatus: 'approved', location: { district: 'Thanjavur', state: 'Tamil Nadu' }, createdAt: '2024-06-15', views: 580, images: [{ url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' }] },
        { _id: '3', name: 'Meenakshi Temple', approvalStatus: 'rejected', location: { district: 'Madurai', state: 'Tamil Nadu' }, createdAt: '2024-05-20', views: 0, images: [{ url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400' }], rejectionReason: 'Insufficient historical documentation.' },
      ]);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchSubmissions(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this submission?')) return;
    try {
      await heritageAPI.delete(id);
      setSubmissions(prev => prev.filter(s => s._id !== id));
      toast.success('Submission deleted');
    } catch { toast.error('Failed to delete'); }
  };

  const statusBadge = (status) => ({
    approved: 'badge-green',
    rejected: 'badge-red',
    pending: 'badge-yellow',
  }[status] || 'badge-buff');

  return (
    <DashboardLayout>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-accent-700">My Submissions</h1>
          <Link to="/dashboard/upload" className="btn-primary text-sm py-2.5 flex items-center gap-2">
            <FiPlus size={16} /> New Submission
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total', count: submissions.length, color: 'bg-primary-100 text-accent-700' },
            { label: 'Approved', count: submissions.filter(s => s.approvalStatus === 'approved').length, color: 'bg-green-100 text-green-700' },
            { label: 'Pending', count: submissions.filter(s => s.approvalStatus === 'pending').length, color: 'bg-yellow-100 text-yellow-700' },
          ].map(stat => (
            <div key={stat.label} className={`${stat.color} rounded-2xl p-4 text-center`}>
              <p className="font-bold text-2xl">{stat.count}</p>
              <p className="text-xs font-medium mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
        ) : submissions.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <p className="text-4xl mb-3">🏛️</p>
            <p className="text-gray-500 mb-4">No submissions yet</p>
            <Link to="/dashboard/upload" className="btn-primary inline-flex items-center gap-2"><FiPlus size={16} /> Upload Your First Heritage</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {submissions.map((item, i) => (
              <motion.div key={item._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="glass-card p-4 flex gap-4 items-start">
                <img src={item.images?.[0]?.url || getHeritagePlaceholderImage(i)} alt={item.name} className="w-20 h-16 object-cover rounded-xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-accent-700 text-sm">{item.name}</h3>
                    <span className={`badge text-xs capitalize ${statusBadge(item.approvalStatus)}`}>{item.approvalStatus}</span>
                  </div>
                  <p className="flex items-center gap-1 text-xs text-gray-500 mt-1"><FiMapPin size={10} />{item.location?.district}, {item.location?.state}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Submitted: {formatDate(item.createdAt)} · {item.views} views</p>
                  {item.rejectionReason && (
                    <p className="text-xs text-red-500 mt-1 bg-red-50 px-2 py-1 rounded-lg">Reason: {item.rejectionReason}</p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Link to={`/heritage/${item._id}`} className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" aria-label="View"><FiEye size={15} /></Link>
                  <button onClick={() => handleDelete(item._id)} className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors" aria-label="Delete"><FiTrash2 size={15} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default MySubmissions;
