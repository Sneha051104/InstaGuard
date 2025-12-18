import React, { useState } from "react";
import { Shield, Zap, Info, Instagram } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ ADDED

function Analyzer() {
  const [activeTab, setActiveTab] = useState("quick");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const navigate = useNavigate(); // ✅ ADDED

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }

    // Navigate to result page
    navigate(`/result/${username.trim()}`); // ✅ FIXED

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8000/analyze/",
        { username: username },
        { headers: { "Content-Type": "application/json" } }
      );
      setResult(response.data);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.detail || "Something went wrong");
      } else {
        setError("Server not reachable. Is FastAPI running?");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-white p-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            Instagram Profile Analyzer
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Detect fake and suspicious Instagram profiles using advanced
            AI-powered analysis
          </p>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground max-w-3xl mx-auto shadow-xl border-slate-200">
          {/* <div className="flex flex-col space-y-1.5 p-6 border-b bg-gradient-to-r from-slate-50 to-purple-50">
            <div className="h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground grid w-full grid-cols-1 mb-4">
              <button
                type="button"
                onClick={() => setActiveTab("quick")}
                className={`flex items-center justify-center gap-2 rounded-md px-3 py-1 text-sm font-medium transition ${
                  activeTab === "quick"
                    ? "bg-white text-slate-900 shadow"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Zap className="w-4 h-4" />
                Quick Analysis
              </button>
              
            </div>

            <div className="font-semibold leading-none tracking-tight flex items-center gap-2 text-slate-900">
              {activeTab === "quick"
                ? "Real-Time Profile Scanner"
                : "Manual Data Entry Form"}
            </div>
            <div className="text-sm text-slate-600">
              {activeTab === "quick"
                ? "Enter a username and we'll automatically fetch and analyze the profile"
                : "Manually input profile stats to analyze authenticity"}
            </div>
          </div> */}
          <div className="flex flex-col space-y-1.5 p-6 border-b bg-gradient-to-r from-slate-50 to-purple-50">
            {/* ---- TAB BUTTONS (Quick + Detailed) ---- */}
            <div
              className="h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground 
                  grid w-full grid-cols-2 mb-4"
            >
              {/* QUICK TAB */}
              <button
                type="button"
                onClick={() => setActiveTab("quick")}
                className={`justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium 
                  flex items-center gap-2 transition-all
                  ${
                    activeTab === "quick"
                      ? "bg-white text-slate-900 shadow"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
              >
                <Zap className="w-4 h-4" />
                Quick Analysis
              </button>

              {/* DETAILED TAB */}
              <button
                type="button"
                onClick={() => setActiveTab("detailed")}
                className={`justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium 
                  flex items-center gap-2 transition-all
                  ${
                    activeTab === "detailed"
                      ? "bg-white text-slate-900 shadow"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="lucide lucide-file-text w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                  <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                  <path d="M10 9H8"></path>
                  <path d="M16 13H8"></path>
                  <path d="M16 17H8"></path>
                </svg>
                Detailed Input
              </button>
            </div>

            {/* ---- TITLE + DESCRIPTION ---- */}
            <div className="font-semibold leading-none tracking-tight flex items-center gap-2 text-slate-900">
              {activeTab === "quick"
                ? "Real-Time Profile Scanner"
                : "Manual Profile Analysis"}
            </div>

            <div className="text-sm text-slate-600">
              {activeTab === "quick"
                ? "Enter a username and we'll automatically fetch and analyze the profile"
                : "Manually enter profile details for in-depth analysis"}
            </div>
          </div>

          <div className="p-6">
            {activeTab === "quick" ? (
              <form className="space-y-6" onSubmit={handleAnalyze}>
                <div className="relative w-full rounded-lg border px-4 py-3 text-sm bg-blue-50 border-blue-200">
                  <Info className="absolute left-4 top-4 text-blue-600 w-4 h-4" />
                  <div className="pl-7 text-blue-800">
                    <strong>Real-Time Analysis:</strong> Enter any Instagram
                    username and we'll automatically fetch public profile data
                    and provide an instant risk assessment.
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="username"
                    className="text-slate-700 font-medium text-lg"
                  >
                    Instagram Username
                  </label>
                  <div className="relative">
                    <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      id="username"
                      type="text"
                      placeholder="username or @username"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="flex h-12 w-full rounded-md border border-slate-300 bg-transparent pl-10 pr-3 shadow-sm text-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
                    />
                  </div>
                  <p className="text-sm text-slate-500">
                    Enter without @ symbol (e.g., "cristiano")
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-xl border border-purple-200">
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-purple-600" />
                    What We'll Check:
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li>Follower & following counts and their ratio</li>
                    <li>Profile completeness (bio, picture, verification)</li>
                    <li>Username patterns and suspicious indicators</li>
                    <li>Bio content analysis</li>
                    <li>Overall authenticity score</li>
                  </ul>
                </div>

                <div className="relative w-full rounded-lg border px-4 py-3 text-sm bg-amber-50 border-amber-200">
                  <Info className="absolute left-4 top-4 text-amber-600 w-4 h-4" />
                  <div className="pl-7 text-amber-800">
                    <strong>Note:</strong> Works best for public profiles.
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-4 text-lg font-semibold shadow-lg transition"
                >
                  {loading ? "Analyzing..." : "Analyze Now"}
                </button>

                {error && (
                  <p className="text-red-600 text-center font-medium">
                    {error}
                  </p>
                )}
              </form>
            ) : (
              <form className="space-y-6" onSubmit={handleAnalyze}>
                <div className="space-y-2">
                  <label
                    className="text-sm leading-none text-slate-700 font-medium"
                    htmlFor="username"
                  >
                    Username *
                  </label>
                  <input
                    className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-sm border-slate-300"
                    id="username"
                    placeholder="e.g., johndoe123"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label
                      className="text-sm text-slate-700 font-medium"
                      htmlFor="followers"
                    >
                      Followers Count *
                    </label>
                    <input
                      type="number"
                      className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-sm border-slate-300"
                      id="followers"
                      placeholder="e.g., 1500"
                      min="0"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      className="text-sm text-slate-700 font-medium"
                      htmlFor="following"
                    >
                      Following Count *
                    </label>
                    <input
                      type="number"
                      className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-sm border-slate-300"
                      id="following"
                      placeholder="e.g., 500"
                      min="0"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      className="text-sm text-slate-700 font-medium"
                      htmlFor="posts"
                    >
                      Posts Count *
                    </label>
                    <input
                      type="number"
                      className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-sm border-slate-300"
                      id="posts"
                      placeholder="e.g., 25"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    className="text-sm text-slate-700 font-medium"
                    htmlFor="bio"
                  >
                    Bio / Description
                  </label>
                  <textarea
                    className="flex min-h-[60px] w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-sm border-slate-300"
                    id="bio"
                    placeholder="Profile biography or description"
                    rows="3"
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label
                    className="text-sm text-slate-700 font-medium"
                    htmlFor="profile_pic"
                  >
                    Profile Picture URL (optional)
                  </label>
                  <input
                    className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-sm border-slate-300"
                    id="profile_pic"
                    placeholder="https://..."
                  />
                </div>

                {/* SWITCHES */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <label
                      className="text-sm text-slate-700 font-medium cursor-pointer"
                      htmlFor="has_pic"
                    >
                      Has Profile Picture
                    </label>
                    <button
                      type="button"
                      role="switch"
                      aria-checked="true"
                      className="peer inline-flex h-5 w-9 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm data-[state=checked]:bg-primary"
                    >
                      <span className="block h-4 w-4 rounded-full bg-background shadow-lg translate-x-4"></span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <label
                      className="text-sm text-slate-700 font-medium cursor-pointer"
                      htmlFor="verified"
                    >
                      Verified Account
                    </label>
                    <button
                      type="button"
                      role="switch"
                      aria-checked="false"
                      className="peer inline-flex h-5 w-9 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm data-[state=unchecked]:bg-input"
                    >
                      <span className="block h-4 w-4 rounded-full bg-background shadow-lg"></span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <label
                      className="text-sm text-slate-700 font-medium cursor-pointer"
                      htmlFor="private"
                    >
                      Private Account
                    </label>
                    <button
                      type="button"
                      role="switch"
                      aria-checked="false"
                      className="peer inline-flex h-5 w-9 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm data-[state=unchecked]:bg-input"
                    >
                      <span className="block h-4 w-4 rounded-full bg-background shadow-lg"></span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <label
                      className="text-sm text-slate-700 font-medium cursor-pointer"
                      htmlFor="external_url"
                    >
                      Has External URL
                    </label>
                    <button
                      type="button"
                      role="switch"
                      aria-checked="false"
                      className="peer inline-flex h-5 w-9 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm data-[state=unchecked]:bg-input"
                    >
                      <span className="block h-4 w-4 rounded-full bg-background shadow-lg"></span>
                    </button>
                  </div>
                </div>

                <button
                  className="inline-flex items-center justify-center gap-2 rounded-md w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-6 text-lg font-semibold shadow-lg"
                  type="submit"
                >
                  Analyze Profile
                </button>
              </form>
            )}

            {result && result.profile && (
              <div className="rounded-xl bg-card text-card-foreground shadow-2xl border-2 border-green-200 overflow-hidden mt-6">
                <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600"></div>

                <div className="flex flex-col space-y-1.5 p-6 bg-green-50 border-b">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="tracking-tight text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                        @{result.profile.username}
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-md bg-green-50 text-green-600 border border-green-200 px-3 py-1 text-base font-semibold shadow">
                          {result.risk.toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-green-600">
                          {result.score}% Confidence
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">
                        Confidence Score
                      </span>
                      <span className="text-lg font-bold text-green-600">
                        {result.score}%
                      </span>
                    </div>
                    <div className="relative w-full overflow-hidden rounded-full bg-primary/20 h-3">
                      <div
                        className="h-full bg-green-600 transition-all"
                        style={{ width: `${result.score}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <p className="text-2xl font-bold text-slate-900">
                        {result.profile.followers}
                      </p>
                      <p className="text-xs text-slate-600">Followers</p>
                    </div>
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <p className="text-2xl font-bold text-slate-900">
                        {result.profile.following}
                      </p>
                      <p className="text-xs text-slate-600">Following</p>
                    </div>
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <p className="text-2xl font-bold text-slate-900">
                        {result.profile.posts}
                      </p>
                      <p className="text-xs text-slate-600">Posts</p>
                    </div>
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <p className="text-2xl font-bold text-slate-900">
                        {result.profile.is_verified ? "Yes" : "No"}
                      </p>
                      <p className="text-xs text-slate-600">Verified</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analyzer;
