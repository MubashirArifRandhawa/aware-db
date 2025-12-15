'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { AlertTriangle, BookOpen, Lightbulb, Tag, X, Image as ImageIcon, Users, Trash2 } from 'lucide-react';

export default function CreatePostPage() {
  const router = useRouter();
  const { isDarkMode } = useTheme();
  const [postType, setPostType] = useState('Warning');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  const [threatLevel, setThreatLevel] = useState('Medium');
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      
      let cleanTag = tagInput.trim().replace(/,+$/, '');
      
      if (!cleanTag) return;
      
      if (tags.length >= 5) {
        setError('Maximum 5 tags allowed');
        return;
      }

      if (cleanTag.length < 2) {
        setError('Tag must be at least 2 characters long');
        return;
      }

      if (cleanTag.length > 20) {
        setError('Tag must be less than 20 characters');
        return;
      }

      const newTag = cleanTag.startsWith('#') ? cleanTag : `#${cleanTag}`;
      
      if (tags.includes(newTag)) {
        setError('Tag already added');
        return;
      }

      const tagWithoutHash = newTag.slice(1);
      if (!/^[a-zA-Z0-9_-]+$/.test(tagWithoutHash)) {
        setError('Tags can only contain letters, numbers, hyphens, and underscores');
        return;
      }

      setTags([...tags, newTag]);
      setTagInput('');
      setError('');
    }
  };

  const handleTagInputChange = (e) => {
    const value = e.target.value;
    
    if (value.endsWith(',')) {
      handleAddTag({ key: ',', preventDefault: () => {} });
      return;
    }
    
    setTagInput(value);
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
    setError('');
  };

  const handleScreenshotChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }

      setScreenshot(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      setError('');
    }
  };

  const handleRemoveScreenshot = () => {
    setScreenshot(null);
    setScreenshotPreview(null);
    const fileInput = document.getElementById('screenshot');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (title.length < 5) {
      setError('Title must be at least 5 characters long');
      return;
    }

    if (title.length > 100) {
      setError('Title must be less than 100 characters');
      return;
    }

    if (description.length < 10) {
      setError('Description must be at least 10 characters long');
      return;
    }

    if (description.length > 500) {
      setError('Description must be less than 500 characters');
      return;
    }

    if (tags.length === 0) {
      setError('Please add at least one tag');
      return;
    }

    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', description);
      formData.append('category', postType);
      formData.append('tags', JSON.stringify(tags));
      formData.append('threatLevel', threatLevel);
      formData.append('isAnonymous', isAnonymous);
      
      if (screenshot) {
        formData.append('screenshot', screenshot);
      }

      const response = await fetch('/api/posts/create', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        router.push('/dashboard');
      } else {
        setError(data.message || 'Failed to create post');
      }
    } catch (error) {
      console.error('Submit error:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Create Post Form */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-6 border shadow-md`}>
          <h2 className={`text-xl font-semibold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-2 flex items-center gap-2`}>
            Create Post ✍️
          </h2>
          <p className={`${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          } text-sm mb-6`}>
            Share your experience to help others
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Post Type */}
            <div className="space-y-3">
              <Label className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Post Type
              </Label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPostType('Warning')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    postType === 'Warning'
                      ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                      : isDarkMode
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4" />
                  Warning
                </button>

                <button
                  type="button"
                  onClick={() => setPostType('Story')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    postType === 'Story'
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : isDarkMode
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  Story
                </button>

                <button
                  type="button"
                  onClick={() => setPostType('Tip')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    postType === 'Tip'
                      ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/30'
                      : isDarkMode
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Lightbulb className="w-4 h-4" />
                  Tip
                </button>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Title <span className="text-red-400">*</span>
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="Enter title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                required
                className={`${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-500'
                } focus:border-teal-500 focus:ring-teal-500`}
              />
              <p className={`text-xs ${
                isDarkMode ? 'text-slate-400' : 'text-gray-500'
              } text-right`}>
                {title.length}/100
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Description <span className="text-red-400">*</span>
              </Label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share your experience, warning, or tip..."
                rows={6}
                maxLength={500}
                required
                className={`w-full px-4 py-3 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-500'
                } border rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500 resize-none`}
              />
              <p className={`text-xs ${
                isDarkMode ? 'text-slate-400' : 'text-gray-500'
              } text-right`}>
                {description.length}/500
              </p>
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <Label className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Tags (max 5) <span className="text-red-400">*</span>
              </Label>
              <div className="relative">
                <Tag className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                  isDarkMode ? 'text-slate-400' : 'text-gray-400'
                }`} />
                <Input
                  type="text"
                  placeholder="Add tags... (Press Enter or comma)"
                  value={tagInput}
                  onChange={handleTagInputChange}
                  onKeyDown={handleAddTag}
                  disabled={tags.length >= 5}
                  className={`pl-10 ${
                    isDarkMode 
                      ? 'bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-500'
                  } focus:border-teal-500 focus:ring-teal-500`}
                />
              </div>
              <p className={`text-xs ${
                isDarkMode ? 'text-slate-500' : 'text-gray-500'
              }`}>
                Type a tag and press Enter or comma. Max 20 characters per tag.
              </p>
              
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-teal-600 text-white text-sm rounded-full animate-in fade-in duration-200"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:bg-teal-700 rounded-full p-0.5 transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Threat Level */}
            <div className="space-y-3">
              <Label className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Threat Level
              </Label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setThreatLevel('Low')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    threatLevel === 'Low'
                      ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                      : isDarkMode
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-current"></div>
                  Low
                </button>

                <button
                  type="button"
                  onClick={() => setThreatLevel('Medium')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    threatLevel === 'Medium'
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                      : isDarkMode
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-current"></div>
                  Medium
                </button>

                <button
                  type="button"
                  onClick={() => setThreatLevel('High')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    threatLevel === 'High'
                      ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                      : isDarkMode
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-current"></div>
                  High
                </button>
              </div>
            </div>

            {/* Screenshot Upload */}
            <div className="space-y-3">
              <Label className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Screenshot (Optional)
              </Label>
              
              {!screenshotPreview ? (
                <div className="relative">
                  <input
                    type="file"
                    id="screenshot"
                    accept="image/*"
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="screenshot"
                    className={`flex flex-col items-center justify-center h-40 ${
                      isDarkMode 
                        ? 'bg-slate-700/30 border-slate-600 hover:border-teal-500 hover:bg-slate-700/50' 
                        : 'bg-gray-50 border-gray-300 hover:border-teal-500 hover:bg-gray-100'
                    } border-2 border-dashed rounded-xl cursor-pointer transition-all`}
                  >
                    <ImageIcon className={`w-10 h-10 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-400'
                    } mb-2`} />
                    <span className={`${
                      isDarkMode ? 'text-slate-300' : 'text-gray-700'
                    } text-sm font-medium`}>
                      📷 Add Screenshot (Optional)
                    </span>
                    <span className={`${
                      isDarkMode ? 'text-slate-500' : 'text-gray-500'
                    } text-xs mt-1`}>
                      Click to upload (Max 5MB)
                    </span>
                  </label>
                </div>
              ) : (
                <div className={`relative rounded-xl overflow-hidden border-2 ${
                  isDarkMode ? 'border-slate-600' : 'border-gray-300'
                }`}>
                  <img
                    src={screenshotPreview}
                    alt="Preview"
                    className={`w-full h-auto max-h-80 object-contain ${
                      isDarkMode ? 'bg-slate-900' : 'bg-gray-100'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleRemoveScreenshot}
                    className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 rounded-full transition-colors shadow-lg"
                  >
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                  <div className={`absolute bottom-0 left-0 right-0 ${
                    isDarkMode 
                      ? 'bg-gradient-to-t from-slate-900/90 to-transparent' 
                      : 'bg-gradient-to-t from-white/90 to-transparent'
                  } p-3`}>
                    <p className={`${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    } text-sm font-medium truncate`}>
                      {screenshot?.name}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Privacy Toggle */}
            <div className="space-y-3">
              <Label className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } text-sm font-medium`}>
                Privacy
              </Label>
              <div className={`flex items-center justify-between p-4 ${
                isDarkMode 
                  ? 'bg-slate-700/30 border-slate-600' 
                  : 'bg-gray-50 border-gray-300'
              } rounded-xl border`}>
                <div className="flex items-center gap-3">
                  <Users className={`w-5 h-5 ${
                    isDarkMode ? 'text-slate-400' : 'text-gray-500'
                  }`} />
                  <div>
                    <p className={`${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    } text-sm font-medium`}>
                      Post Anonymously
                    </p>
                    <p className={`${
                      isDarkMode ? 'text-slate-400' : 'text-gray-600'
                    } text-xs`}>
                      {isAnonymous ? 'Post as Anonymous' : 'Show as your profile'}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={isAnonymous}
                  onCheckedChange={setIsAnonymous}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className={`p-3 ${
                isDarkMode 
                  ? 'bg-red-500/10 border-red-500/50' 
                  : 'bg-red-50 border-red-200'
              } border rounded-lg animate-in fade-in duration-200`}>
                <p className={`${
                  isDarkMode ? 'text-red-400' : 'text-red-600'
                } text-sm`}>
                  {error}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                onClick={() => router.back()}
                variant="outline"
                className={`flex-1 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white hover:bg-slate-700' 
                    : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
                } py-6`}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={isLoading || title.length < 5 || description.length < 10 || tags.length === 0}
                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="mr-2">🚀</span>
                {isLoading ? 'Publishing...' : 'Publish Post'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
