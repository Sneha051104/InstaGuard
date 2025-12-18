import React, { useEffect, useState } from "react";
import {
  Search,
  Calendar,
  TrendingUp,
  CircleCheckBig,
  TriangleAlert,
  CircleX,
} from "lucide-react";

function History() {
  const [search, setSearch] = useState("");
  const [histories, setHistories] = useState([]);

  // Simulate fetching data (replace with API call)
  useEffect(() => {
    setTimeout(() => {
      const fetchedHistories = [
        {
          username: "@amitabh",
          status: "REAL",
          color: "green",
          confidence: 95,
          date: "Nov 3, 2025 at 3:17 PM",
          followers: 37612943,
          following: 92,
          posts: 1397,
          risks: [],
        },
        {
          username: "@deepikapadukone",
          status: "REAL",
          color: "green",
          confidence: 95,
          date: "Nov 2, 2025 at 8:06 AM",
          followers: 80300000,
          following: 220,
          posts: 644,
          risks: ["fake followers", "engagement rate"],
        },
        {
          username: "@shoaib2087",
          status: "SUSPICIOUS",
          color: "amber",
          confidence: 80,
          date: "Nov 2, 2025 at 8:05 AM",
          followers: 0,
          following: 0,
          posts: 0,
          risks: [
            "Follower-to-Following ratio",
            "Account age indicators",
            "Profile completeness",
            "+4 more",
          ],
        },
      ];
      setHistories(fetchedHistories);
    }, 500);
  }, []);

  const filtered = histories.filter((h) =>
    h.username.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status, color) => {
    const styles =
      color === "green"
        ? "bg-green-50 text-green-700 border-green-200"
        : color === "amber"
        ? "bg-amber-50 text-amber-700 border-amber-200"
        : "bg-red-50 text-red-700 border-red-200";
    const Icon =
      status === "REAL"
        ? CircleCheckBig
        : status === "SUSPICIOUS"
        ? TriangleAlert
        : CircleX;
    return (
      <div
        className={`inline-flex items-center gap-1 border rounded-md px-2 py-0.5 text-xs font-semibold ${styles}`}
      >
        <Icon className="w-4 h-4" />
        {status}
      </div>
    );
  };

  // Helper to format large numbers like 1234567 -> 1,234,567
  const formatNumber = (num) => num.toLocaleString();

  return (
    <div className="flex-1 overflow-y-auto p-10 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-left mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Analysis History
          </h1>
          <p className="text-slate-600">
            Review all previously analyzed Instagram profiles
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-lg mb-8 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-slate-300 pl-10 pr-3 py-2.5 text-base text-slate-800 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-400"
            />
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-5">
          {filtered.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition p-5"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                {/* Left Side */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg md:text-xl font-semibold text-slate-900">
                      {item.username}
                    </h3>
                    {getStatusBadge(item.status, item.color)}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {item.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" /> {item.confidence}% confidence
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-slate-50 rounded-lg p-2">
                    <p className="text-lg font-semibold text-slate-900">
                      {formatNumber(item.followers)}
                    </p>
                    <p className="text-xs text-slate-600">Followers</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2">
                    <p className="text-lg font-semibold text-slate-900">
                      {formatNumber(item.following)}
                    </p>
                    <p className="text-xs text-slate-600">Following</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2">
                    <p className="text-lg font-semibold text-slate-900">
                      {formatNumber(item.posts)}
                    </p>
                    <p className="text-xs text-slate-600">Posts</p>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              {item.risks && item.risks.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-3">
                  <p className="text-sm font-medium text-slate-800 mb-2">
                    Risk Factors:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.risks.map((risk, j) => (
                      <span
                        key={j}
                        className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-0.5"
                      >
                        {risk}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default History;
