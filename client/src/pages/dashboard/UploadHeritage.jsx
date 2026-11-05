import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { heritageAPI, categoryAPI } from '../../services/api';
import { indianStates } from '../../utils/helpers';
import toast from 'react-hot-toast';

const UploadHeritage = () => {
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    categoryAPI.getAll({ type: 'heritage' }).then(r => setCategories(r.data.data || [])).catch(() => {});
  }, []);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    const previews = files.map(f => URL.createObjectURL(f));
    setImagePreviews(previews);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, val]) => {
        if (val !== undefined && val !== '') formData.append(key, val);
      });
      images.forEach(img => formData.append('images', img));

      await heritageAPI.create(formData);
      toast.success('Heritage submitted for review!');
      navigate('/dashboard/submissions');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (err) => `input-field ${err ? 'border-red-400' : ''}`;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="font-display font-bold text-2xl text-accent-700 mb-6">Upload Heritage Site</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" encType="multipart/form-data">
          {/* Basic Info */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-accent-600 text-base">Basic Information</h2>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Heritage Name *</label>
              <input type="text" className={inputClass(errors.name)} placeholder="e.g., Taj Mahal" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Description *</label>
              <textarea rows={4} className={`${inputClass(errors.description)} resize-none`} placeholder="Describe the heritage site..." {...register('description', { required: 'Description is required', minLength: { value: 50, message: 'At least 50 characters' } })} />
              {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Category</label>
                <select className="input-field" {...register('category')} aria-label="Category">
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Construction Year</label>
                <input type="number" className="input-field" placeholder="e.g., 1632" {...register('constructionYear')} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">History</label>
              <textarea rows={3} className="input-field resize-none" placeholder="Historical background..." {...register('history')} />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Architecture</label>
              <textarea rows={3} className="input-field resize-none" placeholder="Architectural style and features..." {...register('architecture')} />
            </div>

            <div className="flex items-center gap-3">
              <input type="checkbox" id="unesco" {...register('unescoStatus')} className="w-4 h-4 accent-accent-500" />
              <label htmlFor="unesco" className="text-sm font-medium text-charcoal">UNESCO World Heritage Site</label>
            </div>
          </div>

          {/* Location */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-accent-600 text-base">Location</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Address</label>
                <input type="text" className="input-field" placeholder="Street address" {...register('location[address]')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">District *</label>
                <input type="text" className={inputClass(errors['location.district'])} placeholder="District" {...register('location[district]', { required: 'District is required' })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">State *</label>
                <select className={inputClass(errors['location.state'])} {...register('location[state]', { required: 'State is required' })} aria-label="State">
                  <option value="">Select state</option>
                  {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Country</label>
                <input type="text" className="input-field" defaultValue="India" {...register('location[country]')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Latitude</label>
                <input type="number" step="0.000001" className="input-field" placeholder="e.g., 27.1751" {...register('location[coordinates][latitude]')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Longitude</label>
                <input type="number" step="0.000001" className="input-field" placeholder="e.g., 78.0421" {...register('location[coordinates][longitude]')} />
              </div>
            </div>
          </div>

          {/* Visit Info */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-accent-600 text-base">Visit Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Opening Hours</label>
                <input type="text" className="input-field" placeholder="e.g., 6:00 AM - 7:00 PM" {...register('openingHours')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Entry Fee</label>
                <input type="text" className="input-field" placeholder="e.g., ₹50 adults, ₹20 children" {...register('entryFee')} />
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-accent-600 text-base">Images</h2>
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-primary-300 rounded-2xl p-8 cursor-pointer hover:border-accent-400 hover:bg-primary-50 transition-colors">
              <FiUpload size={28} className="text-accent-400" />
              <div className="text-center">
                <p className="text-sm font-medium text-accent-600">Click to upload images</p>
                <p className="text-xs text-gray-400 mt-0.5">PNG, JPG, WEBP up to 10MB each (max 10)</p>
              </div>
              <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" aria-label="Upload images" />
            </label>

            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {imagePreviews.map((src, i) => (
                  <div key={i} className="relative group">
                    <img src={src} alt={`Preview ${i + 1}`} className="w-full aspect-square object-cover rounded-xl" />
                    <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Remove image">
                      <FiX size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base flex items-center justify-center gap-2">
            {loading ? (
              <><motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity }} className="w-5 h-5 border-2 border-current border-t-transparent rounded-full" />Uploading...</>
            ) : (
              <><FiUpload size={18} />Submit for Review</>
            )}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default UploadHeritage;
