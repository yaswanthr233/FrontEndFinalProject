// src/pages/Auth/Signup.jsx
import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";


const Signup = ({ switchToLogin }) => {
  const { signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(email, password);
    } catch (err) {
      setError(err.message || "Failed to create account");
    }
  };

  return (
    <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Create account</h1>
        <p className="text-sm text-slate-500">
          Sign up to start planning safe and smart trips.
        </p>
      </div>

      {error && (
        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-2 focus:ring-teal-100"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">
            Password
          </label>
          <input
            type="password"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-2 focus:ring-teal-100"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800"
        >
          Sign up
        </button>
      </form>

      <p className="text-xs text-slate-500 text-center">
        Already have an account?{" "}
        <button
          type="button"
          onClick={switchToLogin}
          className="font-semibold text-teal-600 hover:underline"
        >
          Login
        </button>
      </p>
    </div>
  );
};

export default Signup;
