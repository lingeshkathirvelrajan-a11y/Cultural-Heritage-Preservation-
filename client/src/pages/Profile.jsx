import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FiUser, FiMail, FiMapPin, FiGlobe, FiCamera, FiSave, FiLock } from 'react-icons/fi';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/layout/MainLayout';
import Breadcrumb from '../components/common/Breadcrumb';
import { getAvatarUrl, formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user?.name, bio: user?.bio, location: user?.location, website: user?.website },
  });

  const { register: registerPw, handleSubmit: handlePwSubmit, reset: resetPw, watch, formState: { errors: pwErrors } } = useForm();
  const newPassword = watch('newPassword');

  const onProfileSubmit = async (data) => {
    setLoading(true);
    try {
      const { data: res } = await authAPI.updateProfile(data);
      updateUser(res.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  const onPasswordSubmit = async (data) => {
    setPwLoading(true);
    try {
      await authAPI.updatePassword(data);
      resetPw();
      toast.success('Password updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password update failed');
    } finally { setPwLoading(false); }
  };

  const tabs = [
    { id: 'profile', label: 'Profile Info' },
    { id: 'password', label: 'Change Password' },
  ];

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: 'Profile' }]} />

        {/* Profile header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 mb-6 flex items-center gap-5">
          <div className="relative">
            <img src={getAvatarUrl(user?.avatar, user?.name)} alt={user?.name} className="w-20 h-20 rounded-2xl object-cover border-3 border-primary-300 shadow-cultural" />
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-accent-500 rounded-full flex items-center justify-center text-white shadow-sm hover:bg-accent-600 transition-colors" aria-label="Change avatar">
              <FiCamera size={13} />
            </button>
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-accent-700">{user?.name}</h1>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className={`badge capitalize text-xs ${user?.role === 'admin' ? 'bg-accent-100 text-accent-700' : user?.role === 'researcher' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                {user?.role}
              </span>
              <span className="text-xs text-gray-400">Member since {formatDate(user?.createdAt)}</span>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-cream-300 p-1 rounded-xl mb-6">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-white shadow-sm text-accent-700' : 'text-gray-500 hover:text-accent-600'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
            <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                  <input type="text" className={`input-field pl-11 ${errors.name ? 'border-red-400' : ''}`} {...register('name', { required: 'Name required' })} />
                </div>
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Bio</label>
                <textarea rows={3} className="input-field resize-none" placeholder="Tell us about yourself..." {...register('bio', { maxLength: { value: 500, message: 'Max 500 characters' } })} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1.5">Location</label>
                  <div className="relative">
                    <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input type="text" className="input-field pl-11" placeholder="City, State" {...register('location')} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1.5">Website</label>
                  <div className="relative">
                    <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input type="url" className="input-field pl-11" placeholder="https://..." {...register('website')} />
                  </div>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
                <FiSave size={16} />{loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </motion.div>
        )}

        {activeTab === 'password' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
            <form onSubmit={handlePwSubmit(onPasswordSubmit)} className="space-y-5">
              {[
                { id: 'currentPassword', label: 'Current Password', validate: { required: 'Required' } },
                { id: 'newPassword', label: 'New Password', validate: { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } } },
                { id: 'confirmNewPassword', label: 'Confirm New Password', validate: { required: 'Required', validate: v => v === newPassword || 'Passwords do not match' } },
              ].map(field => (
                <div key={field.id}>
                  <label className="block text-sm font-medium text-charcoal mb-1.5">{field.label}</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input type="password" className={`input-field pl-11 ${pwErrors[field.id] ? 'border-red-400' : ''}`} {...registerPw(field.id, field.validate)} />
                  </div>
                  {pwErrors[field.id] && <p className="mt-1 text-xs text-red-500">{pwErrors[field.id].message}</p>}
                </div>
              ))}
              <button type="submit" disabled={pwLoading} className="btn-primary flex items-center gap-2">
                <FiLock size={16} />{pwLoading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </motion.div>
        )}
      </div>
    </MainLayout>
  );
};

export default Profile;
