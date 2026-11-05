import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiTrash2, FiEdit2, FiToggleLeft, FiToggleRight, FiUserCheck } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { userAPI } from '../../services/api';
import { formatDate, getAvatarUrl, getRoleColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (roleFilter) params.role = roleFilter;
      const { data } = await userAPI.getAll(params);
      setUsers(data.data || []);
      setTotal(data.total || 0);
    } catch {
      // Sample data
      setUsers([
        { _id: '1', name: 'Admin User', email: 'admin@heritage.in', role: 'admin', isActive: true, createdAt: '2024-01-01', avatar: {} },
        { _id: '2', name: 'Researcher One', email: 'researcher@heritage.in', role: 'researcher', isActive: true, createdAt: '2024-02-15', avatar: {} },
        { _id: '3', name: 'Visitor User', email: 'visitor@heritage.in', role: 'visitor', isActive: true, createdAt: '2024-03-10', avatar: {} },
        { _id: '4', name: 'Dr. Priya Sharma', email: 'priya@example.com', role: 'researcher', isActive: true, createdAt: '2024-04-05', avatar: {} },
        { _id: '5', name: 'Arjun Mehta', email: 'arjun@example.com', role: 'visitor', isActive: false, createdAt: '2024-05-12', avatar: {} },
      ]);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, [page, roleFilter]);

  const handleToggleStatus = async (id) => {
    try {
      const { data } = await userAPI.toggleStatus(id);
      setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: data.data.isActive } : u));
      toast.success(data.message);
    } catch { toast.error('Failed to update status'); }
  };

  const handleRoleChange = async (id, role) => {
    try {
      await userAPI.updateRole(id, role);
      setUsers(prev => prev.map(u => u._id === id ? { ...u, role } : u));
      toast.success('Role updated');
    } catch { toast.error('Failed to update role'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await userAPI.delete(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch { toast.error('Failed to delete user'); }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-accent-700">Manage Users</h1>
          <span className="badge badge-buff">{total} Total Users</span>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="input-field pl-11 text-sm" aria-label="Search users" />
          </div>
          <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="input-field text-sm sm:w-44" aria-label="Filter by role">
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="researcher">Researcher</option>
            <option value="visitor">Visitor</option>
          </select>
        </div>

        {/* Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-300 border-b border-primary-100">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-accent-600 uppercase tracking-wider">User</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-accent-600 uppercase tracking-wider">Role</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-accent-600 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-accent-600 uppercase tracking-wider">Joined</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-accent-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {users.map((user, i) => (
                  <motion.tr key={user._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="hover:bg-primary-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src={getAvatarUrl(user.avatar, user.name)} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-primary-200" />
                        <div>
                          <p className="font-medium text-charcoal">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        value={user.role}
                        onChange={e => handleRoleChange(user._id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer focus:outline-none ${getRoleColor(user.role)}`}
                        aria-label={`Change role for ${user.name}`}
                      >
                        <option value="visitor">Visitor</option>
                        <option value="researcher">Researcher</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => handleToggleStatus(user._id)} className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${user.isActive ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
                        {user.isActive ? <FiToggleRight size={14} /> : <FiToggleLeft size={14} />}
                        {user.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-gray-500">{formatDate(user.createdAt)}</td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => handleDelete(user._id)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" aria-label={`Delete ${user.name}`}>
                        <FiTrash2 size={15} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminUsers;
