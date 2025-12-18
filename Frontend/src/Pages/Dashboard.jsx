import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import {
  Shield,
  CircleCheckBig,
  CircleX,
  TrendingUp,
  Activity,
  PieChart as PieIcon,
  AlertTriangle,
} from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAnalyses: 6,
    realProfiles: 3,
    fakeProfiles: 1,
    avgConfidence: 89.2,
  });

  const [barData, setBarData] = useState([]);

  const topRisks = [
    { name: "No available data on followers, following, posts, or bio", count: 2 },
    { name: "No profile picture", count: 2 },
    { name: "Not verified", count: 2 },
    { name: "No external URL in bio", count: 2 },
    { name: "Fake followers", count: 1 },
  ];

  // Update stats dynamically (simulate API call)
  useEffect(() => {
    setTimeout(() => {
      setStats({
        totalAnalyses: 10,
        realProfiles: 6,
        fakeProfiles: 2,
        avgConfidence: 91.5,
      });

      // Generate dynamic bar data based on stats
      setBarData([
        { date: "Nov 1", Real: 2, Fake: 0, Suspicious: 1 },
        { date: "Nov 2", Real: 3, Fake: 1, Suspicious: 0 },
        { date: "Nov 3", Real: 1, Fake: 1, Suspicious: 1 },
        { date: "Nov 4", Real: 0, Fake: 0, Suspicious: 2 },
      ]);
    }, 500);
  }, []);

  // Dynamic Pie Chart Data
  const pieData = [
    { name: "Real", value: stats.realProfiles, color: "#10b981" },
    { name: "Fake", value: stats.fakeProfiles, color: "#ef4444" },
    {
      name: "Suspicious",
      value: stats.totalAnalyses - stats.realProfiles - stats.fakeProfiles,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-slate-600">
          Overview of Instagram profile analysis statistics
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Analyses"
          value={stats.totalAnalyses}
          subtitle="All time"
          icon={<Shield className="w-6 h-6 text-white" />}
          bg="from-purple-500 to-indigo-600"
        />
        <StatCard
          title="Real Profiles"
          value={stats.realProfiles}
          subtitle={`${((stats.realProfiles / stats.totalAnalyses) * 100).toFixed(0)}% of total`}
          icon={<CircleCheckBig className="w-6 h-6 text-white" />}
          bg="from-green-500 to-emerald-600"
        />
        <StatCard
          title="Fake Profiles"
          value={stats.fakeProfiles}
          subtitle={`${((stats.fakeProfiles / stats.totalAnalyses) * 100).toFixed(0)}% of total`}
          icon={<CircleX className="w-6 h-6 text-white" />}
          bg="from-red-500 to-pink-600"
        />
        <StatCard
          title="Avg Confidence"
          value={`${stats.avgConfidence}%`}
          subtitle="Prediction accuracy"
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          bg="from-blue-500 to-cyan-600"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Pie Chart */}
        <ChartCard
          title="Prediction Distribution"
          icon={<PieIcon className="w-5 h-5 text-purple-600" />}
        >
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, value }) => `${name} ${value}`}
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Bar Chart */}
        <ChartCard
          title="Recent Analysis Trends"
          icon={<Activity className="w-5 h-5 text-purple-600" />}
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Real" fill="#10b981" />
              <Bar dataKey="Fake" fill="#ef4444" />
              <Bar dataKey="Suspicious" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Top Risk Factors Card */}
      <div className="rounded-2xl border border-gray-100 bg-white shadow-lg hover:shadow-xl transition duration-300">
        <div className="flex items-center gap-2 p-6 border-b">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-semibold text-gray-800">Top Risk Factors</h2>
        </div>

        <div className="p-6 pt-0 space-y-3">
          {topRisks.map((risk, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-slate-700">{risk.name}</span>
              </div>
              <span className="text-sm font-bold text-amber-600">
                {risk.count} {risk.count > 1 ? "times" : "time"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Reusable Stat Card
const StatCard = ({ title, value, subtitle, icon, bg }) => (
  <div className="rounded-2xl bg-white shadow-md hover:shadow-lg border border-gray-100 transition-all duration-300">
    <div className="p-6 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-600">{title}</p>
        <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
        <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
      </div>
      <div
        className={`p-3 rounded-xl bg-gradient-to-br ${bg} shadow-md flex items-center justify-center`}
      >
        {icon}
      </div>
    </div>
  </div>
);

// Reusable Chart Card
const ChartCard = ({ title, icon, children }) => (
  <div className="rounded-2xl border border-gray-100 bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 p-6 border-b">
      {icon}
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
    </div>
    <div className="p-6">{children}</div>
  </div>
);

export default Dashboard;
