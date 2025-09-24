"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Loader } from "lucide-react";

interface TestResult {
  name: string;
  status: "loading" | "success" | "error";
  message: string;
  data?: any;
}

export default function TestPage() {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [running, setRunning] = useState(false);

  const API_BASE = "http://localhost:8000";

  const runTests = async () => {
    setRunning(true);
    setTests([]);

    const testCases = [
      {
        name: "Backend Health Check",
        test: async () => {
          const response = await fetch(`${API_BASE}/health`);
          const data = await response.json();
          return { status: response.ok, message: data.message, data };
        }
      },
      {
        name: "API Root Endpoint",
        test: async () => {
          const response = await fetch(`${API_BASE}/`);
          const data = await response.json();
          return { status: response.ok, message: data.message, data };
        }
      },
      {
        name: "Social Posts API",
        test: async () => {
          const response = await fetch(`${API_BASE}/api/social-posts/`);
          const data = await response.json();
          return { status: response.ok, message: `Found ${data.length} posts`, data };
        }
      },
      {
        name: "Hashtag Suggestions",
        test: async () => {
          const response = await fetch(`${API_BASE}/api/social-posts/suggest-hashtags`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: "Amazing new product!", count: 5 })
          });
          const data = await response.json();
          return { status: response.ok, message: `Generated ${data.hashtags.length} hashtags`, data };
        }
      },
      {
        name: "Content Analysis",
        test: async () => {
          const response = await fetch(`${API_BASE}/api/social-posts/analyze-content`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: "Check out our new features!" })
          });
          const data = await response.json();
          return { status: response.ok, message: `Engagement score: ${data.engagement_score}`, data };
        }
      },
      {
        name: "Analytics Dashboard",
        test: async () => {
          const response = await fetch(`${API_BASE}/api/analytics/dashboard`);
          const data = await response.json();
          return { status: response.ok, message: `Total posts: ${data.total_posts}`, data };
        }
      },
      {
        name: "AI Insights",
        test: async () => {
          const response = await fetch(`${API_BASE}/api/analytics/insights`);
          const data = await response.json();
          return { status: response.ok, message: "AI insight generated", data };
        }
      },
      {
        name: "Product Customization",
        test: async () => {
          const response = await fetch(`${API_BASE}/api/product-customization/`);
          const data = await response.json();
          return { status: response.ok, message: `Found ${data.length} customizations`, data };
        }
      }
    ];

    for (const testCase of testCases) {
      setTests(prev => [...prev, { name: testCase.name, status: "loading", message: "Running..." }]);
      
      try {
        const result = await testCase.test();
        setTests(prev => prev.map(test => 
          test.name === testCase.name 
            ? { 
                name: testCase.name, 
                status: result.status ? "success" : "error", 
                message: result.message,
                data: result.data
              }
            : test
        ));
      } catch (error) {
        setTests(prev => prev.map(test => 
          test.name === testCase.name 
            ? { 
                name: testCase.name, 
                status: "error", 
                message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
                data: null
              }
            : test
        ));
      }
    }

    setRunning(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "error":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "loading":
        return <Loader className="h-5 w-5 text-blue-500 animate-spin" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-50 border-green-200";
      case "error":
        return "bg-red-50 border-red-200";
      case "loading":
        return "bg-blue-50 border-blue-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const successCount = tests.filter(t => t.status === "success").length;
  const totalCount = tests.length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">API Test Suite</h1>
        <p className="text-gray-600 mb-6">
          Test all API endpoints to ensure the backend is working correctly
        </p>
        
        <button
          onClick={runTests}
          disabled={running}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {running ? "Running Tests..." : "Run All Tests"}
        </button>
      </div>

      {tests.length > 0 && (
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Test Results ({successCount}/{totalCount} passed)
            </h2>
            
            <div className="space-y-3">
              {tests.map((test, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${getStatusColor(test.status)}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(test.status)}
                      <span className="font-medium text-gray-900">{test.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">{test.message}</span>
                  </div>
                  
                  {test.data && test.status === "success" && (
                    <details className="mt-2">
                      <summary className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">
                        View Response Data
                      </summary>
                      <pre className="mt-2 p-3 bg-gray-100 rounded text-xs overflow-x-auto">
                        {JSON.stringify(test.data, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              ))}
            </div>
          </div>

          {successCount === totalCount && totalCount > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-green-800 mb-2">
                🎉 All Tests Passed!
              </h3>
              <p className="text-green-700">
                Your Social Media Scheduler API is working perfectly. 
                You can now use all the features of the application.
              </p>
            </div>
          )}

          {successCount < totalCount && totalCount > 0 && !running && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
              <XCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                ⚠️ Some Tests Failed
              </h3>
              <p className="text-yellow-700">
                Please check that the backend server is running on http://localhost:8000
              </p>
            </div>
          )}
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Test Information</h3>
        <div className="text-sm text-blue-700 space-y-1">
          <p><strong>Backend URL:</strong> {API_BASE}</p>
          <p><strong>API Documentation:</strong> <a href={`${API_BASE}/docs`} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">{API_BASE}/docs</a></p>
          <p><strong>Health Check:</strong> <a href={`${API_BASE}/health`} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">{API_BASE}/health</a></p>
        </div>
      </div>
    </div>
  );
}
