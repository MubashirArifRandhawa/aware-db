'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  ThumbsUp, 
  MessageCircle, 
  AlertTriangle,
  Send,
  X
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState({});
  const [isLoadingComments, setIsLoadingComments] = useState({});
  const [isPostingComment, setIsPostingComment] = useState({});

  // Report Modal States
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportPostId, setReportPostId] = useState(null);
  const [selectedReason, setSelectedReason] = useState('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  const reportReasons = [
    {
      id: 'spam',
      label: 'Spam',
      description: 'Repetitive or promotional content'
    },
    {
      id: 'misinformation',
      label: 'Misinformation',
      description: 'False or misleading information'
    },
    {
      id: 'harassment',
      label: 'Harassment',
      description: 'Bullying or abusive behavior'
    },
    {
      id: 'inappropriate',
      label: 'Inappropriate Content',
      description: 'Offensive or unsuitable material'
    },
    {
      id: 'scam',
      label: 'Potential Scam',
      description: 'Scam or phishing attempt'
    },
    {
      id: 'other',
      label: 'Other',
      description: 'Provide your own reason'
    }
  ];

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchPosts();
  }, [user, router]);

  useEffect(() => {
    filterPosts();
  }, [activeFilter, searchQuery, posts]);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/posts', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterPosts = () => {
    let filtered = [...posts]; // Create a copy to avoid mutation

    // Apply category filter first
    if (activeFilter !== 'All Posts') {
      filtered = filtered.filter(post => post.category === activeFilter);
    }

    // Apply search filter
    if (searchQuery && searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      
      filtered = filtered.filter(post => {
        // Search in content
        const contentMatch = post.content?.toLowerCase().includes(query);
        
        // Search in username
        const usernameMatch = post.username?.toLowerCase().includes(query);
        
        // Search in category
        const categoryMatch = post.category?.toLowerCase().includes(query);
        
        // Search in email (if available)
        const emailMatch = post.email?.toLowerCase().includes(query);

        return contentMatch || usernameMatch || categoryMatch || emailMatch;
      });
    }

    setFilteredPosts(filtered);
  };

  const handleLike = async (postId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/posts/like', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ postId }),
      });

      if (response.ok) {
        const data = await response.json();
        setPosts(prevPosts =>
          prevPosts.map(post =>
            post.id === postId
              ? { ...post, likes_count: data.likesCount, user_has_liked: data.liked }
              : post
          )
        );
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const toggleComments = async (postId) => {
    if (expandedPostId === postId) {
      setExpandedPostId(null);
      return;
    }

    setExpandedPostId(postId);

    if (!comments[postId]) {
      await fetchComments(postId);
    }
  };

  const fetchComments = async (postId) => {
    setIsLoadingComments(prev => ({ ...prev, [postId]: true }));
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/posts/comments?postId=${postId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setComments(prev => ({ ...prev, [postId]: data.comments }));
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoadingComments(prev => ({ ...prev, [postId]: false }));
    }
  };

  const handlePostComment = async (postId) => {
    const commentText = newComment[postId]?.trim();
    if (!commentText) return;

    setIsPostingComment(prev => ({ ...prev, [postId]: true }));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/posts/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ postId, commentText }),
      });

      if (response.ok) {
        const data = await response.json();
        
        setComments(prev => ({
          ...prev,
          [postId]: [...(prev[postId] || []), data.comment]
        }));

        setPosts(prevPosts =>
          prevPosts.map(post =>
            post.id === postId
              ? { ...post, comments_count: (post.comments_count || 0) + 1 }
              : post
          )
        );

        setNewComment(prev => ({ ...prev, [postId]: '' }));
      }
    } catch (error) {
      console.error('Error posting comment:', error);
    } finally {
      setIsPostingComment(prev => ({ ...prev, [postId]: false }));
    }
  };

  const handleOpenReportModal = (postId) => {
    setReportPostId(postId);
    setShowReportModal(true);
    setSelectedReason('');
  };

  const handleCloseReportModal = () => {
    setShowReportModal(false);
    setReportPostId(null);
    setSelectedReason('');
  };

  const handleSubmitReport = async () => {
    if (!selectedReason) {
      alert('Please select a reason for reporting');
      return;
    }

    setIsSubmittingReport(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/posts/report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          postId: reportPostId,
          reason: reportReasons.find(r => r.id === selectedReason)?.label
        }),
      });

      if (response.ok) {
        alert('Report submitted successfully. Thank you for helping keep our community safe.');
        handleCloseReportModal();
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to submit report');
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setIsSubmittingReport(false);
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const postDate = new Date(timestamp);
    const diffInSeconds = Math.floor((now - postDate) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Warning':
        return 'bg-red-500';
      case 'Story':
        return 'bg-blue-500';
      case 'Tip':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getUserInitial = (username) => {
    return username ? username.charAt(0).toUpperCase() : 'U';
  };

  // Clear search handler
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <>
      {/* Search and Filters */}
      <div className={`max-w-2xl mx-auto px-4 py-4 sticky top-[120px] z-[5] ${
        isDarkMode ? 'bg-slate-900/95' : 'bg-white/95'
      } backdrop-blur-sm`}>
        {/* Search Bar */}
        <div className="relative">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
            isDarkMode ? 'text-slate-400' : 'text-gray-400'
          }`} />
          <Input
            type="text"
            placeholder="Search posts, users, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`pl-10 pr-10 ${
              isDarkMode 
                ? 'bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-500'
            } focus:border-teal-500 focus:ring-teal-500`}
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                isDarkMode ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'
              } transition`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Show search results count */}
        {searchQuery && (
          <p className={`${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          } text-xs mt-2`}>
            {filteredPosts.length} result{filteredPosts.length !== 1 ? 's' : ''} found
          </p>
        )}

        {/* Filter Tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
          {['All Posts', 'Warning', 'Story', 'Tip'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeFilter === filter
                  ? 'bg-teal-600 text-white shadow-md'
                  : isDarkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Feed */}
      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
            <p className={`${isDarkMode ? 'text-slate-400' : 'text-gray-600'} mt-2`}>
              Loading posts...
            </p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className={`text-center py-8 ${
            isDarkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-white border-gray-200'
          } rounded-2xl border shadow-sm`}>
            <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>
              {searchQuery ? `No posts found for "${searchQuery}"` : 'No posts found'}
            </p>
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="mt-3 text-teal-600 hover:text-teal-700 text-sm font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div
              key={post.id}
              className={`${
                isDarkMode 
                  ? 'bg-slate-800/80 border-slate-700 hover:border-slate-600' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              } backdrop-blur-sm rounded-2xl border transition-all overflow-hidden shadow-sm hover:shadow-md`}
            >
              <div className="p-5">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {getUserInitial(post.username)}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        } font-medium`}>
                          {post.username || 'Anonymous'}
                        </span>
                        <span className={`${getCategoryColor(post.category)} text-white text-xs px-2 py-0.5 rounded font-medium`}>
                          {post.category}
                        </span>
                      </div>
                      <span className={`${
                        isDarkMode ? 'text-slate-400' : 'text-gray-500'
                      } text-xs`}>
                        {getTimeAgo(post.created_at)}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleOpenReportModal(post.id)}
                    className={`${
                      isDarkMode ? 'text-slate-400 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
                    } transition`}
                  >
                    <AlertTriangle className="w-5 h-5" />
                  </button>
                </div>

                {/* Post Content */}
                <p className={`${
                  isDarkMode ? 'text-slate-200' : 'text-gray-700'
                } text-sm leading-relaxed mb-4`}>
                  {post.content}
                </p>

                {/* Post Actions */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 transition-all ${
                      post.user_has_liked
                        ? 'text-teal-600'
                        : isDarkMode 
                          ? 'text-slate-400 hover:text-slate-300' 
                          : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <ThumbsUp className={`w-5 h-5 ${post.user_has_liked ? 'fill-teal-600' : ''}`} />
                    <span className="text-sm font-medium">{post.likes_count || 0}</span>
                  </button>

                  <button 
                    onClick={() => toggleComments(post.id)}
                    className={`flex items-center gap-2 transition-all ${
                      expandedPostId === post.id
                        ? 'text-teal-600'
                        : isDarkMode 
                          ? 'text-slate-400 hover:text-slate-300' 
                          : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.comments_count || 0}</span>
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              {expandedPostId === post.id && (
                <div className={`border-t ${
                  isDarkMode ? 'border-slate-700 bg-slate-900/50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                    {isLoadingComments[post.id] ? (
                      <div className="text-center py-4">
                        <div className="inline-block w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : comments[post.id]?.length > 0 ? (
                      comments[post.id].map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                            {getUserInitial(comment.username)}
                          </div>
                          <div className="flex-1">
                            <div className={`${
                              isDarkMode ? 'bg-slate-800' : 'bg-white border border-gray-200'
                            } rounded-lg p-3`}>
                              <p className={`${
                                isDarkMode ? 'text-white' : 'text-gray-900'
                              } text-sm font-medium mb-1`}>
                                {comment.username}
                              </p>
                              <p className={`${
                                isDarkMode ? 'text-slate-300' : 'text-gray-700'
                              } text-sm`}>
                                {comment.commentText}
                              </p>
                            </div>
                            <span className={`${
                              isDarkMode ? 'text-slate-500' : 'text-gray-400'
                            } text-xs ml-2 mt-1`}>
                              {getTimeAgo(comment.createdAt)}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className={`${
                        isDarkMode ? 'text-slate-400' : 'text-gray-500'
                      } text-sm text-center py-4`}>
                        No comments yet. Be the first to comment!
                      </p>
                    )}
                  </div>

                  <div className={`p-4 border-t ${
                    isDarkMode ? 'border-slate-700' : 'border-gray-200'
                  }`}>
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="Write a comment..."
                        value={newComment[post.id] || ''}
                        onChange={(e) => setNewComment(prev => ({ 
                          ...prev, 
                          [post.id]: e.target.value 
                        }))}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !isPostingComment[post.id]) {
                            handlePostComment(post.id);
                          }
                        }}
                        disabled={isPostingComment[post.id]}
                        className={`flex-1 ${
                          isDarkMode 
                            ? 'bg-slate-800 border-slate-600 text-white placeholder:text-slate-400' 
                            : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-500'
                        } focus:border-teal-500 focus:ring-teal-500`}
                      />
                      <button
                        onClick={() => handlePostComment(post.id)}
                        disabled={isPostingComment[post.id] || !newComment[post.id]?.trim()}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition flex items-center gap-2 font-medium"
                      >
                        {isPostingComment[post.id] ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span className="text-sm">Post</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className={`w-full max-w-md ${
            isDarkMode 
              ? 'bg-slate-800 border-slate-700' 
              : 'bg-white border-gray-200'
          } rounded-2xl border shadow-2xl animate-in zoom-in duration-200`}>
            {/* Modal Header */}
            <div className={`flex items-center justify-between p-6 border-b ${
              isDarkMode ? 'border-slate-700' : 'border-gray-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <h2 className={`text-lg font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Report Post
                </h2>
              </div>
              <button
                onClick={handleCloseReportModal}
                className={`${
                  isDarkMode ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'
                } transition`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                Please select a reason for reporting this post.
              </p>

              <div className="space-y-2">
                {reportReasons.map((reason) => (
                  <button
                    key={reason.id}
                    onClick={() => setSelectedReason(reason.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedReason === reason.id
                        ? isDarkMode
                          ? 'border-teal-500 bg-teal-500/10'
                          : 'border-teal-500 bg-teal-50'
                        : isDarkMode
                          ? 'border-slate-700 bg-slate-700/30 hover:border-slate-600'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0 ${
                        selectedReason === reason.id
                          ? 'border-teal-500 bg-teal-500'
                          : isDarkMode
                            ? 'border-slate-500'
                            : 'border-gray-400'
                      }`}>
                        {selectedReason === reason.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        } font-medium mb-1`}>
                          {reason.label}
                        </p>
                        <p className={`${
                          isDarkMode ? 'text-slate-400' : 'text-gray-600'
                        } text-sm`}>
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className={`flex gap-3 p-6 border-t ${
              isDarkMode ? 'border-slate-700' : 'border-gray-200'
            }`}>
              <button
                onClick={handleCloseReportModal}
                className={`flex-1 px-4 py-3 rounded-xl font-medium transition ${
                  isDarkMode
                    ? 'bg-slate-700 text-white hover:bg-slate-600'
                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReport}
                disabled={isSubmittingReport || !selectedReason}
                className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-xl transition"
              >
                {isSubmittingReport ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </div>
                ) : (
                  'Submit Report'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
