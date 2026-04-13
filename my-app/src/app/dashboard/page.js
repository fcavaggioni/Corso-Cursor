'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getExperiences, createExperience, updateExperience, deleteExperience, toggleExperienceStatus } from '../../lib/experiences';

export default function Dashboard() {
  const [experiences, setExperiences] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'travel',
    status: 'planned',
    priority: 'medium',
    targetDate: ''
  });

  // Load experiences from Supabase on component mount
  useEffect(() => {
    loadExperiences();
  }, []);

  const loadExperiences = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await getExperiences();
      
      if (error) {
        setError('Failed to load experiences. Please check your Supabase configuration.');
        console.error('Error loading experiences:', error);
      } else {
        setExperiences(data || []);
      }
    } catch (err) {
      setError('An unexpected error occurred while loading experiences.');
      console.error('Unexpected error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateExperience = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      setError(null);
      const experienceData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        status: formData.status,
        priority: formData.priority,
        target_date: formData.targetDate || null
      };

      const { data, error } = await createExperience(experienceData);
      
      if (error) {
        setError('Failed to create experience. Please try again.');
        console.error('Error creating experience:', error);
      } else {
        setExperiences([data, ...experiences]);
        setFormData({ title: '', description: '', category: 'travel', status: 'planned', priority: 'medium', targetDate: '' });
        setShowCreateForm(false);
      }
    } catch (err) {
      setError('An unexpected error occurred while creating the experience.');
      console.error('Unexpected error:', err);
    }
  };

  const handleEditExperience = (experience) => {
    setEditingExperience(experience);
    setFormData({
      title: experience.title,
      description: experience.description,
      category: experience.category,
      status: experience.status,
      priority: experience.priority,
      targetDate: experience.target_date || ''
    });
    setShowCreateForm(true);
  };

  const handleUpdateExperience = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      setError(null);
      const updates = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        status: formData.status,
        priority: formData.priority,
        target_date: formData.targetDate || null
      };

      const { data, error } = await updateExperience(editingExperience.id, updates);
      
      if (error) {
        setError('Failed to update experience. Please try again.');
        console.error('Error updating experience:', error);
      } else {
        setExperiences(experiences.map(exp => 
          exp.id === editingExperience.id ? data : exp
        ));
        setFormData({ title: '', description: '', category: 'travel', status: 'planned', priority: 'medium', targetDate: '' });
        setShowCreateForm(false);
        setEditingExperience(null);
      }
    } catch (err) {
      setError('An unexpected error occurred while updating the experience.');
      console.error('Unexpected error:', err);
    }
  };

  const handleDeleteExperience = async (expId) => {
    if (confirm('Are you sure you want to delete this experience?')) {
      try {
        setError(null);
        const { error } = await deleteExperience(expId);
        
        if (error) {
          setError('Failed to delete experience. Please try again.');
          console.error('Error deleting experience:', error);
        } else {
          setExperiences(experiences.filter(exp => exp.id !== expId));
        }
      } catch (err) {
        setError('An unexpected error occurred while deleting the experience.');
        console.error('Unexpected error:', err);
      }
    }
  };

  const handleToggleExperienceStatus = async (expId, currentStatus) => {
    try {
      setError(null);
      const { data, error } = await toggleExperienceStatus(expId, currentStatus);
      
      if (error) {
        setError('Failed to update experience status. Please try again.');
        console.error('Error toggling experience status:', error);
      } else {
        setExperiences(experiences.map(exp => 
          exp.id === expId ? data : exp
        ));
      }
    } catch (err) {
      setError('An unexpected error occurred while updating the experience status.');
      console.error('Unexpected error:', err);
    }
  };

  const categories = [
    { value: 'travel', label: 'Travel', icon: '✈️', color: 'from-blue-400 to-cyan-400' },
    { value: 'learning', label: 'Learning', icon: '📚', color: 'from-green-400 to-emerald-400' },
    { value: 'adventure', label: 'Adventure', icon: '🏔️', color: 'from-orange-400 to-red-400' },
    { value: 'creative', label: 'Creative', icon: '🎨', color: 'from-purple-400 to-pink-400' },
    { value: 'health', label: 'Health & Fitness', icon: '💪', color: 'from-teal-400 to-green-400' },
    { value: 'social', label: 'Social', icon: '👥', color: 'from-yellow-400 to-orange-400' },
    { value: 'career', label: 'Career', icon: '💼', color: 'from-indigo-400 to-blue-400' },
    { value: 'other', label: 'Other', icon: '⭐', color: 'from-gray-400 to-slate-400' }
  ];

  const priorities = [
    { value: 'low', label: 'Low', color: 'text-gray-500' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-500' },
    { value: 'high', label: 'High', color: 'text-red-500' }
  ];

  const statuses = [
    { value: 'planned', label: 'Planned', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
    { value: 'in-progress', label: 'In Progress', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-black dark:to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-light text-gray-900 dark:text-white mb-2">
                Your Life Journey
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Plan, track, and celebrate your dreams and experiences
              </p>
              <div className="mt-4 flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                <span>📝 {experiences.length} experiences planned</span>
                <span>✅ {experiences.filter(exp => exp.status === 'completed').length} completed</span>
                <span>🚀 {experiences.filter(exp => exp.status === 'in-progress').length} in progress</span>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 border border-pink-200 rounded-full text-sm font-medium text-pink-600 bg-white/50 hover:bg-white/70 dark:bg-gray-800/50 dark:text-pink-400 dark:border-pink-800 dark:hover:bg-gray-800/70 backdrop-blur-sm transition-all duration-200"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-8 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-700 dark:text-red-300">{error}</p>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-red-400 hover:text-red-600 dark:hover:text-red-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Create/Edit Form */}
        {showCreateForm && (
          <div className="mb-8 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-xl border border-pink-100 dark:border-pink-900/30 p-8">
            <h2 className="text-2xl font-light text-gray-900 dark:text-white mb-6">
              {editingExperience ? 'Edit Experience' : 'Add New Experience'}
            </h2>
            <form onSubmit={editingExperience ? handleUpdateExperience : handleCreateExperience} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  What do you want to do? *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-pink-800 dark:text-white"
                  placeholder="e.g., Visit New York, Learn to surf, Start a blog..."
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tell us more about it
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-pink-800 dark:text-white"
                  placeholder="Why is this important to you? What do you hope to achieve?"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-pink-800 dark:text-white"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.icon} {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-pink-800 dark:text-white"
                  >
                    {statuses.map(status => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-pink-800 dark:text-white"
                  >
                    {priorities.map(priority => (
                      <option key={priority.value} value={priority.value}>
                        {priority.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Date (optional)
                </label>
                <input
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:border-pink-800 dark:text-white"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-200"
                >
                  {editingExperience ? 'Update Experience' : 'Add Experience'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateForm(false);
                    setEditingExperience(null);
                    setFormData({ title: '', description: '', category: 'travel', status: 'planned', priority: 'medium', targetDate: '' });
                  }}
                  className="px-6 py-3 border border-pink-200 rounded-xl shadow-sm text-sm font-medium text-pink-600 bg-white hover:bg-pink-50 dark:bg-gray-700 dark:text-pink-400 dark:border-pink-800 dark:hover:bg-gray-600 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Experiences List */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-xl border border-pink-100 dark:border-pink-900/30">
          <div className="px-8 py-6 border-b border-pink-100 dark:border-pink-900/30">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-light text-gray-900 dark:text-white">
                Your Experiences ({experiences.length})
              </h2>
              {!showCreateForm && (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center px-6 py-3 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Experience
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="px-8 py-16 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
              <p className="text-gray-500 dark:text-gray-400">Loading your experiences...</p>
            </div>
          ) : experiences.length === 0 ? (
            <div className="px-8 py-16 text-center">
              <div className="text-6xl mb-4">🌟</div>
              <h3 className="text-xl font-light text-gray-900 dark:text-white mb-2">Start Your Journey</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">Add your first experience and begin planning the life you've always dreamed of.</p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center px-6 py-3 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Your First Experience
              </button>
            </div>
          ) : (
            <div className="divide-y divide-pink-100 dark:divide-pink-900/30">
              {experiences.map((experience) => {
                const categoryInfo = categories.find(cat => cat.value === experience.category);
                const statusInfo = statuses.find(status => status.value === experience.status);
                const priorityInfo = priorities.find(priority => priority.value === experience.priority);
                
                return (
                  <div key={experience.id} className="px-8 py-6 hover:bg-pink-50/50 dark:hover:bg-pink-900/10 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">{categoryInfo?.icon}</span>
                          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                            {experience.title}
                          </h3>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusInfo?.color}`}>
                            {statusInfo?.label}
                          </span>
                          <span className={`text-xs font-medium ${priorityInfo?.color}`}>
                            {priorityInfo?.label} Priority
                          </span>
                        </div>
                        
                        {experience.description && (
                          <p className="text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">
                            {experience.description}
                          </p>
                        )}
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                          <span>📅 Added: {new Date(experience.created_at).toLocaleDateString()}</span>
                          {experience.target_date && (
                            <span>🎯 Target: {new Date(experience.target_date).toLocaleDateString()}</span>
                          )}
                          {experience.completed_at && (
                            <span>✅ Completed: {new Date(experience.completed_at).toLocaleDateString()}</span>
                          )}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryInfo?.color} text-white`}>
                            {categoryInfo?.label}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => handleToggleExperienceStatus(experience.id, experience.status)}
                          className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${
                            experience.status === 'completed'
                              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
                              : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800'
                          }`}
                        >
                          {experience.status === 'completed' ? 'Undo' : 'Complete'}
                        </button>
                        
                        <button
                          onClick={() => handleEditExperience(experience)}
                          className="px-4 py-2 text-sm font-medium text-pink-600 bg-pink-100 rounded-xl hover:bg-pink-200 dark:bg-pink-900 dark:text-pink-300 dark:hover:bg-pink-800 transition-all duration-200"
                        >
                          Edit
                        </button>
                        
                        <button
                          onClick={() => handleDeleteExperience(experience.id)}
                          className="px-4 py-2 text-sm font-medium text-red-600 bg-red-100 rounded-xl hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800 transition-all duration-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

