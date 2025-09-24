"use client";

import { useState, useEffect } from "react";
import { Calendar, Clock, Upload, Hash, Zap, CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface ScheduledPost {
  id: number;
  content: string;
  image_path?: string;
  platforms: string[];
  scheduled_time: string;
  status: string;
  created_at: string;
  published_at?: string;
  error_message?: string;
}

interface HashtagSuggestion {
  hashtags: string[];
  content: string;
}

export default function SocialPostsPage() {
  const [posts, setPosts] = useState<ScheduledPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    content: "",
    platforms: [] as string[],
    scheduled_time: "",
    image: null as File | null
  });
  const [hashtagSuggestions, setHashtagSuggestions] = useState<string[]>([]);
  const [postingTimeSuggestion, setPostingTimeSuggestion] = useState<any>(null);
  const [contentAnalysis, setContentAnalysis] = useState<any>(null);

  const API_BASE = "http://localhost:8000";

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/social-posts/`);
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    formDataToSend.append("content", formData.content);
    formDataToSend.append("platforms", JSON.stringify(formData.platforms));
    formDataToSend.append("scheduled_time", formData.scheduled_time);
    
    if (formData.image) {
      formDataToSend.append("image", formData.image);
    }

    try {
      const response = await fetch(`${API_BASE}/api/social-posts/schedule`, {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        setFormData({ content: "", platforms: [], scheduled_time: "", image: null });
        setShowForm(false);
        fetchPosts();
      }
    } catch (error) {
      console.error("Error scheduling post:", error);
    }
  };

  const getHashtagSuggestions = async () => {
    if (!formData.content) return;
    
    try {
      const response = await fetch(`${API_BASE}/api/social-posts/suggest-hashtags`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: formData.content, count: 5 }),
      });
      const data = await response.json();
      setHashtagSuggestions(data.hashtags);
    } catch (error) {
      console.error("Error getting hashtag suggestions:", error);
    }
  };

  const getPostingTimeSuggestion = async (platform: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/social-posts/suggest-posting-time`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform }),
      });
      const data = await response.json();
      setPostingTimeSuggestion(data);
    } catch (error) {
      console.error("Error getting posting time suggestion:", error);
    }
  };

  const analyzeContent = async () => {
    if (!formData.content) return;
    
    try {
      const response = await fetch(`${API_BASE}/api/social-posts/analyze-content`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: formData.content }),
      });
      const data = await response.json();
      setContentAnalysis(data);
    } catch (error) {
      console.error("Error analyzing content:", error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "scheduled":
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Social Media Posts</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          {showForm ? "Cancel" : "Schedule New Post"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Schedule New Post</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="What's on your mind?"
              />
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={getHashtagSuggestions}
                  className="flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-md text-sm hover:bg-purple-200"
                >
                  <Hash className="h-4 w-4 mr-1" />
                  Get Hashtags
                </button>
                <button
                  type="button"
                  onClick={analyzeContent}
                  className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-md text-sm hover:bg-green-200"
                >
                  <Zap className="h-4 w-4 mr-1" />
                  Analyze
                </button>
              </div>
            </div>

            {hashtagSuggestions.length > 0 && (
              <div className="bg-purple-50 p-3 rounded-md">
                <p className="text-sm font-medium text-purple-800 mb-2">Suggested Hashtags:</p>
                <div className="flex flex-wrap gap-2">
                  {hashtagSuggestions.map((hashtag, index) => (
                    <span
                      key={index}
                      className="bg-purple-200 text-purple-800 px-2 py-1 rounded text-sm cursor-pointer hover:bg-purple-300"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          content: formData.content + " " + hashtag
                        });
                      }}
                    >
                      {hashtag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {contentAnalysis && (
              <div className="bg-green-50 p-3 rounded-md">
                <p className="text-sm font-medium text-green-800 mb-2">Content Analysis:</p>
                <p className="text-sm text-green-700">
                  Engagement Score: {contentAnalysis.engagement_score}/100
                </p>
                <p className="text-sm text-green-700">
                  Factors: {contentAnalysis.factors.join(", ")}
                </p>
                {contentAnalysis.suggestions.length > 0 && (
                  <p className="text-sm text-green-700">
                    Suggestions: {contentAnalysis.suggestions.join(", ")}
                  </p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Platforms
              </label>
              <div className="flex flex-wrap gap-2">
                {["facebook", "twitter", "instagram", "linkedin"].map((platform) => (
                  <label key={platform} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.platforms.includes(platform)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            platforms: [...formData.platforms, platform]
                          });
                        } else {
                          setFormData({
                            ...formData,
                            platforms: formData.platforms.filter(p => p !== platform)
                          });
                        }
                      }}
                      className="mr-2"
                    />
                    <span className="capitalize">{platform}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Scheduled Time
              </label>
              <input
                type="datetime-local"
                value={formData.scheduled_time}
                onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {formData.platforms.length > 0 && (
                <button
                  type="button"
                  onClick={() => getPostingTimeSuggestion(formData.platforms[0])}
                  className="mt-2 flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-sm hover:bg-blue-200"
                >
                  <Clock className="h-4 w-4 mr-1" />
                  Get Optimal Time
                </button>
              )}
            </div>

            {postingTimeSuggestion && (
              <div className="bg-blue-50 p-3 rounded-md">
                <p className="text-sm font-medium text-blue-800 mb-2">Optimal Posting Time:</p>
                <p className="text-sm text-blue-700">
                  {new Date(postingTimeSuggestion.suggested_time).toLocaleString()}
                </p>
                <p className="text-sm text-blue-700">
                  {postingTimeSuggestion.reason}
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] || null })}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Schedule Post
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Scheduled Posts</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {posts.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500">
              No scheduled posts yet. Create your first post above!
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="px-6 py-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(post.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                    </div>
                    <p className="text-gray-900 mb-2">{post.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(post.scheduled_time).toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <span>Platforms: {post.platforms.join(", ")}</span>
                      </div>
                    </div>
                    {post.error_message && (
                      <p className="text-red-600 text-sm mt-2">{post.error_message}</p>
                    )}
                  </div>
                  {post.image_path && (
                    <img
                      src={`${API_BASE}/${post.image_path}`}
                      alt="Post image"
                      className="w-16 h-16 object-cover rounded-md"
                    />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
