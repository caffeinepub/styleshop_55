import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActor } from "@caffeineai/core-infrastructure";
import { Eye, EyeOff, KeyRound, Lock, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { createActor } from "../../backend";
import {
  useAdminLogin,
  useHasAdminPassword,
  useSetAdminPassword,
} from "../../hooks/useAdminQueries";
import { useAdminStore } from "../../store/adminStore";

function useBackendActor() {
  return useActor(createActor);
}

export function AdminLogin() {
  const { isAuthenticated } = useAdminStore();
  const { isFetching: actorLoading, actor } = useBackendActor();
  const { data: hasPassword, isLoading: checkingPassword } =
    useHasAdminPassword();

  const login = useAdminLogin();
  const setPasswordMutation = useSetAdminPassword();

  const [password, setPasswordValue] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      window.location.href = "/admin/dashboard";
    }
  }, [isAuthenticated]);

  const isFirstTime = hasPassword === false;
  const isLoading = checkingPassword || actorLoading || !actor;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isFirstTime) {
      if (password.length < 8) {
        setError("Password must be at least 8 characters");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      setPasswordMutation.mutate(
        { token: "", newPassword: password },
        {
          onSuccess: () => {
            login.mutate(password, {
              onSuccess: () => {
                window.location.href = "/admin/dashboard";
              },
              onError: (err) =>
                setError(err.message || "Login failed after setup"),
            });
          },
          onError: (err) => setError(err.message || "Failed to set password"),
        },
      );
    } else {
      login.mutate(password, {
        onSuccess: () => {
          window.location.href = "/admin/dashboard";
        },
        onError: (err) => setError(err.message || "Incorrect password"),
      });
    }
  };

  const isPending = login.isPending || setPasswordMutation.isPending;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center mb-4 shadow-lg">
            <ShoppingBag size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold text-slate-100 tracking-tight">
            Dammy's Wardrobe
          </h1>
          <p className="text-slate-400 text-sm mt-1">Admin Panel</p>
        </div>

        {/* Card */}
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-card">
          <div className="flex items-center gap-2 mb-6">
            {isFirstTime ? (
              <KeyRound size={18} className="text-indigo-400" />
            ) : (
              <Lock size={18} className="text-indigo-400" />
            )}
            <h2 className="font-display font-semibold text-slate-100 text-lg">
              {isLoading
                ? "Checking..."
                : isFirstTime
                  ? "Set Admin Password"
                  : "Admin Login"}
            </h2>
          </div>

          {isFirstTime && (
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              This is your first time accessing the admin panel. Create a secure
              password to get started.
            </p>
          )}

          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="admin-login-form"
            >
              <div className="space-y-2">
                <Label
                  htmlFor="admin-password"
                  className="text-slate-300 text-sm"
                >
                  {isFirstTime ? "New Password" : "Password"}
                </Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPasswordValue(e.target.value);
                      setError("");
                    }}
                    placeholder={
                      isFirstTime ? "Min. 8 characters" : "Enter password"
                    }
                    className="bg-slate-800 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 pr-10"
                    autoComplete={
                      isFirstTime ? "new-password" : "current-password"
                    }
                    required
                    data-ocid="admin-password-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {isFirstTime && (
                <div className="space-y-2">
                  <Label
                    htmlFor="confirm-password"
                    className="text-slate-300 text-sm"
                  >
                    Confirm Password
                  </Label>
                  <Input
                    id="confirm-password"
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Repeat your password"
                    className="bg-slate-800 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500"
                    autoComplete="new-password"
                    required
                    data-ocid="admin-confirm-password-input"
                  />
                </div>
              )}

              {error && (
                <p
                  className="text-sm text-red-400 bg-red-950/50 border border-red-800/50 rounded-lg px-3 py-2"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={isPending || !password}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 rounded-lg transition-smooth"
                data-ocid="admin-login-btn"
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    {isFirstTime ? "Setting up..." : "Logging in..."}
                  </span>
                ) : isFirstTime ? (
                  "Set Password & Continue"
                ) : (
                  "Log In"
                )}
              </Button>
            </form>
          )}
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          © {new Date().getFullYear()} Dammy's Wardrobe. Admin access only.
        </p>
      </div>
    </div>
  );
}
