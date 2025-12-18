import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        {
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // ✅ Save token (if returned)
    //   if (response.data.access_token) {
    //     localStorage.setItem("token", response.data.access_token);
    //   }

    //   // ✅ Redirect to dashboard/home
    //   navigate("/");

    } catch (err) {
      setError(
        err.response?.data?.detail || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="relative overflow-hidden border-0 shadow-2xl bg-white/95 backdrop-blur-sm rounded-2xl">

        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200" />

        <div className="p-8 sm:p-10 md:pt-12 md:pb-10 md:px-10">
          <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8">

            {/* Logo */}
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69039201fd555715dd3bf542/3aaf03815_logo.png"
              alt="InstaGuard AI logo"
              className="h-20 w-20 rounded-full shadow-lg ring-4 ring-white/50"
            />

            {/* Heading */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Welcome to InstaGuard AI
              </h1>
              <p className="text-slate-500 text-sm sm:text-base font-medium">
                Sign in to continue
              </p>
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            )}

            {/* Login form */}
            <form
              onSubmit={handleSubmit}
              className="w-full space-y-4 sm:space-y-5"
            >
              {/* Email */}
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 sm:h-12 mt-1 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-11 sm:h-12 mt-1 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 sm:h-12 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all duration-200 font-medium disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* Footer links */}
            <div className="flex flex-col sm:flex-row justify-between w-full text-sm text-slate-500">
              <button className="hover:text-slate-700">
                Forgot password?
              </button>
              <button className="hover:text-slate-700">
                Need an account?{" "}
                <span className="font-medium text-slate-700">
                  Sign up
                </span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
