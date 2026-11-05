import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser({ name: data.name, email: data.email, password: data.password, role: data.role });
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'visitor', label: 'Visitor', icon: '👤', desc: 'Browse and explore heritage' },
    { value: 'researcher', label: 'Researcher', icon: '🔬', desc: 'Upload and contribute content' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-300 via-white to-primary-100 pattern-overlay flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-buff-gradient rounded-2xl flex items-center justify-center shadow-cultural text-3xl">🏛</div>
            <p className="font-display font-bold text-accent-700 text-xl">Cultural Heritage Platform</p>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8">
          <h1 className="font-display font-bold text-2xl text-accent-700 mb-1">Create Account</h1>
          <p className="text-gray-500 text-sm mb-6">Join our cultural heritage community</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5" htmlFor="name">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input id="name" type="text" autoComplete="name" placeholder="Your full name" className={`input-field pl-11 ${errors.name ? 'border-red-400' : ''}`}
                  {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
              </div>
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5" htmlFor="reg-email">Email</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input id="reg-email" type="email" autoComplete="email" placeholder="you@example.com" className={`input-field pl-11 ${errors.email ? 'border-red-400' : ''}`}
                  {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5" htmlFor="reg-password">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input id="reg-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Min 6 characters" className={`input-field pl-11 pr-12 ${errors.password ? 'border-red-400' : ''}`}
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })} />
                <button type="button" onClick={() => setShowPassword(s => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" aria-label="Toggle password visibility">
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5" htmlFor="confirm-password">Confirm Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input id="confirm-password" type="password" autoComplete="new-password" placeholder="Repeat password" className={`input-field pl-11 ${errors.confirmPassword ? 'border-red-400' : ''}`}
                  {...register('confirmPassword', { required: 'Please confirm password', validate: v => v === password || 'Passwords do not match' })} />
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Account Type</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map(role => (
                  <label key={role.value} className="cursor-pointer">
                    <input type="radio" value={role.value} {...register('role')} defaultChecked={role.value === 'visitor'} className="sr-only" />
                    <div className={`p-3 rounded-xl border-2 text-center transition-all ${watch('role') === role.value ? 'border-accent-500 bg-primary-50' : 'border-primary-200 hover:border-primary-300'}`}>
                      <span className="text-xl">{role.icon}</span>
                      <p className="font-semibold text-accent-700 text-sm mt-1">{role.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{role.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-500 font-semibold hover:text-accent-700">Sign In</Link>
          </p>
        </motion.div>

        <p className="mt-6 text-center text-xs text-gray-400">
          <Link to="/" className="hover:text-accent-500">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
