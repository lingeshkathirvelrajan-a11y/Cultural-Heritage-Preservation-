import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiTag, FiX, FiSave } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { categoryAPI } from '../../services/api';
import toast from 'react-hot-toast';

const sampleCategories = [
  { _id: '1', name: 'Mughal Architecture', slug: 'mughal-architecture', count: 24, color: '#F0DC82' },
  { _id: '2', name: 'Buddhist Monuments', slug: 'buddhist-monuments', count: 18, color: '#86EFAC' },
  { _id: '3', name: 'Hindu Temples', slug: 'hindu-temples', count: 42, color: '#FCA5A5' },
  { _id: '4', name: 'Colonial Heritage', slug: 'colonial-heritage', count: 15, color: '#93C5FD' },
  { _id: '5', name: 'Rock-Cut Architecture', slug: 'rock-cut-architecture', count: 11, color: '#C4B5FD' },
  { _id: '6', name: 'UNESCO Sites', slug: 'unesco-sites', count: 40, color: '#FCD34D' },
];

const CategoryModal = ({ category, onClose, onSave }) => {
  const [name, setName] = useState(category?.name || '');
  const [description, setDescription] = useState(category?.description || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) { toast.error('Category name is required'); return; }
    setSaving(true);
    try {
      if (category?._id) {
        const { data } = await categoryAPI.update(category._id, { name, description });
        onSave(data.data, 'update');
        toast.success('Category updated');
      } else {
        const { data } = await categoryAPI.create({ name, description });
        onSave(data.data, 'create');
        toast.success('Category created');
      }
      onClose();
    } catch {
      toast.error('Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-bold text-xl text-accent-700">
            {category ? 'Edit Category' : 'New Category'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Close">
            <FiX size={18} className="text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Category Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mughal Architecture"
              className="input-field"
              aria-label="Category name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this category..."
              rows={3}
              className="input-field resize-none"
              aria-label="Category description"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 btn-secondary text-sm py-2.5">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="flex-1 btn-primary text-sm py-2.5 flex items-center justify-center gap-2">
            <FiSave size={15} />
            {saving ? 'Saving...' : 'Save Category'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'create' | category object for edit

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const { data } = await categoryAPI.getAll();
        setCategories(data.data || []);
      } catch {
        setCategories(sampleCategories);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleSave = (saved, mode) => {
    if (mode === 'create') {
      setCategories((prev) => [saved, ...prev]);
    } else {
      setCategories((prev) => prev.map((c) => (c._id === saved._id ? saved : c)));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category? This cannot be undone.')) return;
    try {
      await categoryAPI.delete(id);
      setCategories((prev) => prev.filter((c) => c._id !== id));
      toast.success('Category deleted');
    } catch {
      toast.error('Failed to delete category');
    }
  };

  const display = categories.length > 0 ? categories : sampleCategories;

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-accent-700">Categories</h1>
            <p className="text-gray-500 text-sm mt-1">Manage heritage classification categories</p>
          </div>
          <button
            onClick={() => setModal('create')}
            className="btn-primary text-sm py-2.5 flex items-center gap-2"
          >
            <FiPlus size={16} /> New Category
          </button>
        </div>

        {/* Stats bar */}
        <div className="glass-card p-4 flex items-center gap-6">
          <div className="text-center">
            <p className="font-display font-bold text-2xl text-accent-700">{display.length}</p>
            <p className="text-xs text-gray-500">Total Categories</p>
          </div>
          <div className="h-8 w-px bg-primary-100" />
          <div className="text-center">
            <p className="font-display font-bold text-2xl text-accent-700">
              {display.reduce((sum, c) => sum + (c.count || 0), 0)}
            </p>
            <p className="text-xs text-gray-500">Total Entries</p>
          </div>
        </div>

        {/* Category grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {display.map((cat, i) => (
              <motion.div
                key={cat._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="glass-card p-5 flex items-center gap-4 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: cat.color || '#F0DC82' }}
                >
                  <FiTag size={20} className="text-accent-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-accent-700 text-sm truncate">{cat.name}</h3>
                  {cat.count !== undefined && (
                    <p className="text-xs text-gray-500 mt-0.5">{cat.count} entries</p>
                  )}
                  {cat.description && (
                    <p className="text-xs text-gray-400 mt-0.5 truncate">{cat.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <button
                    onClick={() => setModal(cat)}
                    className="p-1.5 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors"
                    aria-label={`Edit ${cat.name}`}
                  >
                    <FiEdit2 size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(cat._id)}
                    className="p-1.5 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
                    aria-label={`Delete ${cat.name}`}
                  >
                    <FiTrash2 size={13} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <CategoryModal
            category={modal === 'create' ? null : modal}
            onClose={() => setModal(null)}
            onSave={handleSave}
          />
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default Categories;
