"use client";

import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Users, Calendar, Zap, BarChart3, Eye, Heart, Share2 } from "lucide-react";

interface AnalyticsData {
  posts_published: number;
  posts_scheduled: number;
  posts_failed: number;
  total_posts: number;
}

interface AIInsight {
  insight: string;
  generated_at: string;
}

interface PlatformStats {
  [key: string]: {
    posts: number;
    engagement_rate: number;
    reach: number;
  };
}

interface EngagementTrend {
  date: string;
  posts: number;
  engagement: number;
  reach: number;
}

interface ContentPerformance {
  top_performing: Array<{
    post_id: number;
    content_preview: string;
    platforms: string[];
    published_at: string;
    engagement_score: number;
    reach: number;
    likes: number;
    shares: number;
  }>;
  recent_posts: Array<{
    post_id: number;
    content_preview: string;
    platforms: string[];
    published_at: string;
    engagement_score: number;
    reach: number;
    likes: number;
    shares: number;
  }>;
  avg_engagement: number;
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [insights, setInsights] = useState<AIInsight | null>(null);
  const [platformStats, setPlatformStats] = useState<PlatformStats>({});
  const [engagementTrends, setEngagementTrends] = useState<EngagementTrend[]>([]);
  const [contentPerformance, setContentPerformance] = useState<ContentPerformance | null>(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://localhost:8000";

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      const [analyticsRes, insightsRes, platformRes, trendsRes, performanceRes] = await Promise.all([
        fetch(`${API_BASE}/api/analytics/dashboard`),
        fetch(`${API_BASE}/api/analytics/insights`),
        fetch(`${API_BASE}/api/analytics/platform-stats`),
        fetch(`${API_BASE}/api/analytics/engagement-trends`),
        fetch(`${API_BASE}/api/analytics/content-performance`)
      ]);

      const [analyticsData, insightsData, platformData, trendsData, performanceData] = await Promise.all([
        analyticsRes.json(),
        insightsRes.json(),
        platformRes.json(),
        trendsRes.json(),
        performanceRes.json()
      ]);

      setAnalytics(analyticsData);
      setInsights(insightsData);
      setPlatformStats(platformData);
      setEngagementTrends(trendsData.trends || []);
      setContentPerformance(performanceData);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusChartData = () => {
    if (!analytics) return [];
    return [
      { name: "Published", value: analytics.posts_published, color: "#10B981" },
      { name: "Scheduled", value: analytics.posts_scheduled, color: "#3B82F6" },
      { name: "Failed", value: analytics.posts_failed, color: "#EF4444" }
    ];
  };

  const getPlatformChartData = () => {
    return Object.entries(platformStats).map(([platform, stats]) => ({
      platform: platform.charAt(0).toUpperCase() + platform.slice(1),
      posts: stats.posts,
      engagement: (stats.engagement_rate * 100).toFixed(1),
      reach: stats.reach
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <button
          onClick={fetchAnalyticsData}
          className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
        >
          Refresh Data
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-md">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Published Posts</p>
              <p className="text-2xl font-bold text-gray-900">{analytics?.posts_published || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-md">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Scheduled Posts</p>
              <p className="text-2xl font-bold text-gray-900">{analytics?.posts_scheduled || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-md">
              <BarChart3 className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Failed Posts</p>
              <p className="text-2xl font-bold text-gray-900">{analytics?.posts_failed || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-md">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Posts</p>
              <p className="text-2xl font-bold text-gray-900">{analytics?.total_posts || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {insights && (
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
          <div className="flex items-center mb-4">
            <Zap className="h-6 w-6 text-purple-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">AI Insights</h2>
          </div>
          <p className="text-gray-700 mb-2">{insights.insight}</p>
          <p className="text-sm text-gray-500">
            Generated at: {new Date(insights.generated_at).toLocaleString()}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Post Status Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Post Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={getStatusChartData()}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {getStatusChartData().map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Performance */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Platform Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={getPlatformChartData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="posts" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Engagement Trends */}
      {engagementTrends.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Engagement Trends (Last 30 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="engagement" stroke="#10B981" strokeWidth={2} />
              <Line type="monotone" dataKey="reach" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Content Performance */}
      {contentPerformance && (
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Content Performance</h2>
          </div>
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-900 mb-4">Top Performing Posts</h3>
              <div className="space-y-4">
                {contentPerformance.top_performing.slice(0, 3).map((post, index) => (
                  <div key={post.post_id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">{post.content_preview}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.reach}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Share2 className="h-3 w-3" />
                          {post.shares}
                        </span>
                        <span>Score: {post.engagement_score}/100</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        #{index + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{contentPerformance.avg_engagement.toFixed(1)}</p>
                <p className="text-sm text-blue-800">Avg Engagement Score</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">{contentPerformance.top_performing.length}</p>
                <p className="text-sm text-green-800">Top Performers</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">{contentPerformance.recent_posts.length}</p>
                <p className="text-sm text-purple-800">Recent Posts</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
