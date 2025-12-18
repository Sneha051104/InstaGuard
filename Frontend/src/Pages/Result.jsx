import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  CircleCheck,
  Users,
  Image,
  Shield,
  FileText,
  RefreshCw,
  History,
} from "lucide-react";

function Result() {
  const { username } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await axios.post(
          "http://localhost:8000/analyze/",
          { username },
          { headers: { "Content-Type": "application/json" } }
        );
        setResult(res.data);
      } catch (err) {
        setError(err.response?.data?.detail || "Failed to fetch analysis");
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [username]);

  if (loading) return <p className="text-center mt-10">Loading analysis...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
          Instagram Profile Analyzer
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Detect fake and suspicious Instagram profiles using advanced AI-powered analysis
        </p>
      </div>

      {/* Analysis Card */}
      <div className="rounded-xl bg-card text-card-foreground shadow-2xl border-2 border-green-200 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600"></div>
        <div className="flex flex-col space-y-1.5 p-6 bg-green-50 border-b">
          <div className="flex items-start justify-between">
            <div>
              <div className="tracking-tight text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                @{result.profile.username}
              </div>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-md bg-green-50 text-green-600 border border-green-200 px-3 py-1 text-base font-semibold shadow">
                  <CircleCheck className="w-4 h-4 mr-2" />
                  {result.risk === "Low" ? "REAL" : "SUSPICIOUS"}
                </div>
                <span className="text-sm font-medium text-green-600">
                  {result.score}% Confidence
                </span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
              <CircleCheck className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="p-6 space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-700">Confidence Score</span>
              <span className="text-lg font-bold text-green-600">{result.score}%</span>
            </div>
            <div className="relative w-full overflow-hidden rounded-full bg-primary/20 h-3">
              <div
                className="h-full flex-1 bg-primary transition-all"
                style={{ width: `${result.score}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <Users className="w-6 h-6 text-slate-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">{result.profile.followers}</p>
              <p className="text-xs text-slate-600">Followers</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <Users className="w-6 h-6 text-slate-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">{result.profile.following}</p>
              <p className="text-xs text-slate-600">Following</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <Image className="w-6 h-6 text-slate-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">{result.profile.posts}</p>
              <p className="text-xs text-slate-600">Posts</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <Shield className="w-6 h-6 text-slate-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">
                {result.profile.is_verified ? "Yes" : "No"}
              </p>
              <p className="text-xs text-slate-600">Verified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="rounded-xl border bg-card text-card-foreground shadow-lg">
        <div className="flex flex-col space-y-1.5 p-6">
          <div className="font-semibold leading-none tracking-tight flex items-center gap-2 text-slate-900">
            <FileText className="w-5 h-5 text-purple-600" />
            Detailed Analysis
          </div>
        </div>
        <div className="p-6 pt-0">
          <p className="text-slate-700 leading-relaxed whitespace-pre-line">
            {result.detailed_analysis}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center justify-center gap-2 rounded-md shadow h-12 px-4 flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Analyze Another Profile
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-md shadow h-12 px-4 flex-1 border-2 border-gray-300 font-semibold">
          <History className="w-5 h-5 mr-2" />
          View History
        </button>
      </div>
    </div>
  );
}

export default Result;
