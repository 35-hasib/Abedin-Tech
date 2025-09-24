import Link from "next/link";
import { Calendar, BarChart3, Palette, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          AI-Powered Social Media Scheduler
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Schedule posts across multiple platforms, customize products, and get AI-powered insights 
          to optimize your social media strategy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Challenge 1: Social Posting & Scheduling */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center mb-4">
            <Calendar className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">
              Social Posting & Scheduling
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            Schedule posts across multiple social platforms with AI-powered hashtag suggestions 
            and optimal posting time recommendations.
          </p>
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Multi-platform posting
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              AI hashtag suggestions
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Background scheduling
            </div>
          </div>
          <Link
            href="/social-posts"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Challenge 2: Product Customization */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center mb-4">
            <Palette className="h-8 w-8 text-green-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">
              Product Customization
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            Add custom text overlays to product images and preview your designs 
            before saving them to your collection.
          </p>
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Text overlay on products
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Real-time preview
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Save custom designs
            </div>
          </div>
          <Link
            href="/product-customization"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Design Now
          </Link>
        </div>

        {/* Challenge 3: Analytics Dashboard */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center mb-4">
            <BarChart3 className="h-8 w-8 text-purple-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">
              Analytics Dashboard
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            Track your social media performance with detailed analytics and 
            AI-generated insights to optimize your strategy.
          </p>
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
              Performance metrics
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
              AI insights
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
              Engagement trends
            </div>
          </div>
          <Link
            href="/analytics"
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
          >
            View Analytics
          </Link>
        </div>
      </div>

      {/* AI Features Highlight */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 border border-blue-200">
        <div className="flex items-center mb-4">
          <Zap className="h-8 w-8 text-yellow-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900">AI-Powered Features</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Hashtag Suggestions</h3>
            <p className="text-gray-600">
              Get AI-generated hashtag recommendations based on your content to maximize reach and engagement.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Optimal Posting Times</h3>
            <p className="text-gray-600">
              Receive AI-powered suggestions for the best times to post on each platform for maximum engagement.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Content Analysis</h3>
            <p className="text-gray-600">
              Analyze your content for engagement potential and get suggestions for improvement.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Insights</h3>
            <p className="text-gray-600">
              Get AI-generated insights about your social media performance and actionable recommendations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}