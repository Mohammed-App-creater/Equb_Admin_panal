import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { login as loginApi, getProfile } from "../api/auth";
import toast from "react-hot-toast";
import { SUPPORT_MAILTO } from "../constants/support";

// Ethiopian mobile numbers: 9 digits after +251, starting with 9 (Ethio Telecom) or 7 (Safaricom).
const PHONE_LENGTH = 9;
const PHONE_PATTERN = /^[79]\d{8}$/;

/** Keeps only the 9 local digits, so typing or pasting 0911..., 251911... or +251911... all work. */
const toLocalPhone = (raw: string) => {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("251") && digits.length > PHONE_LENGTH) digits = digits.slice(3);
  digits = digits.replace(/^0+/, "");
  // The first digit can only be 9 or 7
  if (digits && !/^[79]/.test(digits)) return "";
  return digits.slice(0, PHONE_LENGTH);
};

const Login: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!PHONE_PATTERN.test(phone)) {
      setPhoneError(`Enter ${PHONE_LENGTH} digits starting with 9 or 7.`);
      return;
    }
    setIsLoading(true);
    setError("");

    try {
      const response = await loginApi({ phone: `+251${phone}`, password });
      const token = response.token;
      localStorage.setItem('token', token);
      const profile = await getProfile();
      login(token, profile);
      navigate("/dashboard");
      toast.success("Logged in successfully.");
    } catch (err: any) {
      // Don't leave a half-authenticated session behind if the profile fetch failed
      localStorage.removeItem("token");
      const data = err.response?.data;
      const message =
        data?.error || data?.message || data?.detail || "Login failed. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-3xl font-black text-white shadow-xl shadow-primary/30">
            E
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Owner Login
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your Equb circles with ease
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100">
                {error}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number
              </label>
              <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 transition-all focus-within:border-primary focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/5">
                <span className="select-none border-r border-slate-200 px-4 py-4 font-semibold text-slate-900">
                  +251
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => {
                    setPhone(toLocalPhone(e.target.value));
                    setPhoneError("");
                  }}
                  required
                  maxLength={PHONE_LENGTH}
                  placeholder="9XX XXX XXX"
                  aria-invalid={!!phoneError}
                  className="w-full min-w-0 rounded-r-2xl bg-transparent px-4 py-4 text-slate-900 outline-none"
                />
              </div>
              {phoneError && (
                <p className="mt-2 text-xs text-red-600">{phoneError}</p>
              )}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-2xl border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none border"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group relative flex w-full items-center justify-center rounded-2xl bg-primary px-4 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-secondary hover:shadow-primary/30 active:scale-95 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  Sign In
                  <svg
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an owner account?{" "}
            <a href={SUPPORT_MAILTO} className="font-semibold text-primary hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
