import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, resetSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const { error, success } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        setLoading(false);
        navigate("/dashboard");
        dispatch(resetSuccess());
      }, 1200);
    }
  }, [success, navigate, dispatch]);

  useEffect(() => {
    if (error) {
      setLoading(false);
    }
  }, [error]);

  const handleLogin = () => {
    if (!form.username || !form.password) return;
    setLoading(true);
    dispatch(login(form));
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 via-sky-200 to-cyan-100 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-300/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-300/30 rounded-full blur-3xl animate-pulse"></div>

      {/* Glowing Logo Loader */}
      {loading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="flex flex-col items-center">
            <div className="relative flex items-center justify-center w-24 h-24">
              <div className="absolute inset-0 scale-125 rounded-full bg-yellow-400/20 blur-3xl animate-pulse"></div>
              <div className="absolute h-28 w-28 rounded-full border border-yellow-300/30 animate-ping"></div>
              <div className="absolute h-24 w-24 rounded-full border border-yellow-400/40"></div>

              <img
                src="/magiclogo.png"
                alt="logo"
                className="relative z-10 h-14 w-14 object-contain rounded-xl bg-white p-2 shadow-xl transition hover:scale-110"
              />
            </div>

            <h2 className="mt-6 text-white text-xl font-bold tracking-widest">
              Logging In...
            </h2>

            <p className="mt-2 text-yellow-300 text-sm tracking-[0.3em] uppercase">
              Please wait
            </p>
          </div>
        </div>
      )}

      {/* Login Card */}
      <div className="relative w-[450px] max-w-[90%]">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-sky-400 to-sky-200 opacity-30 blur-2xl rounded-3xl animate-pulse"></div>

        <div className="relative bg-white/90 backdrop-blur-xl border border-sky-200 shadow-2xl rounded-3xl p-10">
          {/* Title */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative flex items-center justify-center w-24 h-24 mb-4">
              <div className="absolute inset-0 scale-110 rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 blur-2xl opacity-40 animate-pulse"></div>

              <div className="relative z-10 w-20 h-20 rounded-full overflow-hidden border-2 border-yellow-400 bg-white shadow-[0_0_25px_rgba(250,204,21,0.8)]">
                <img
                  src="/logo.png"
                  alt="Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-sky-900 text-center">
              Magic Login ✨
            </h2>
            <p className="text-sky-600 text-sm mt-2 text-center">
              Welcome back to your magical dashboard
            </p>
          </div>

          {/* Username */}
          <div className="relative mb-5">
            <input
              type="text"
              required
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
              className="peer w-full px-4 pt-5 pb-2 rounded-xl bg-white/20 text-white placeholder-transparent border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Username"
            />
            <label className="absolute left-4 top-2 text-sm text-gray-300 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-blue-400">
              Username
            </label>
          </div>

          {/* Password */}
          <div className="relative mb-5">
            <input
              type={show ? "text" : "password"}
              required
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="peer w-full px-4 pt-5 pb-2 rounded-xl bg-white/20 text-white placeholder-transparent border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              placeholder="Password"
            />
            <label className="absolute left-4 top-2 text-sm text-gray-300 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-400">
              Password
            </label>

            <span
              onClick={() => setShow(!show)}
              className="absolute right-4 top-3 cursor-pointer text-gray-300 hover:text-white text-sm font-medium"
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm mb-4 text-center animate-pulse">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white font-semibold shadow-lg transition duration-300 ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 hover:scale-105 hover:shadow-blue-500/50"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Footer */}
          <p className="text-white text-sm text-center mt-6 opacity-80">
            Welcome to Magic Show
          </p>
        </div>
      </div>
    </div>
  );
}