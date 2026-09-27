import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { confirmPasswordReset, requestPasswordReset } from "../api/auth";

type Step = "phone" | "code";

const inputClass =
  "w-full rounded-2xl border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none border";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const errorMessage = (err: any, fallback: string) =>
    err?.response?.data?.error || err?.response?.data?.detail || fallback;

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await requestPasswordReset(phone.trim());
      toast.success("If that number has an account, a code is on its way.");
      if (res.debug_code) {
        // Only present in development with the console SMS provider
        toast(`Dev code: ${res.debug_code}`, { duration: 15000 });
      }
      setStep("code");
    } catch (err: any) {
      const message = errorMessage(err, "Could not send the code. Please try again.");
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setIsLoading(true);
    try {
      await confirmPasswordReset({
        phone: phone.trim(),
        code: code.trim(),
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      toast.success("Password reset. Please sign in with your new password.");
      navigate("/login");
    } catch (err: any) {
      const data = err?.response?.data;
      let message = errorMessage(err, "Could not reset the password. Please try again.");
      if (typeof data?.remaining_attempts === "number") {
        message += ` ${data.remaining_attempts} attempt(s) left.`;
      }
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
            Reset Password
          </h1>
          <p className="mt-2 text-slate-500">
            {step === "phone"
              ? "Enter your phone number and we'll text you a code"
              : `Enter the code sent to ${phone} and choose a new password`}
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100">
              {error}
            </div>
          )}

          {step === "phone" ? (
            <form onSubmit={handleRequest} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  autoFocus
                  placeholder="0911 22 33 44"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center rounded-2xl bg-primary px-4 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-secondary active:scale-95 disabled:opacity-70"
              >
                {isLoading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  "Send Code"
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  6-digit Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  required
                  autoFocus
                  placeholder="123456"
                  className={`${inputClass} tracking-[0.5em] text-center text-lg font-bold`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center rounded-2xl bg-primary px-4 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-secondary active:scale-95 disabled:opacity-70"
              >
                {isLoading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  "Reset Password"
                )}
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={handleRequest}
                className="w-full text-center text-xs font-medium text-primary hover:underline"
              >
                Didn't get it? Send a new code
              </button>
            </form>
          )}

          <p className="mt-8 text-center text-sm text-slate-500">
            Remembered it?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
