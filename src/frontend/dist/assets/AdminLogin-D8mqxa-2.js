import { c as createLucideIcon, n as useAdminStore, r as reactExports, j as jsxRuntimeExports, S as ShoppingBag, I as Input, B as Button, l as useActor, m as createActor } from "./index-f1ROqYe3.js";
import { L as Label } from "./label-CIC8Zf5j.js";
import { u as useHasAdminPassword, a as useAdminLogin, b as useSetAdminPassword } from "./useAdminQueries-y_TvJfP4.js";
import { L as Lock } from "./lock-Bq_LuJzc.js";
import "./useMutation-DHX4vlWT.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode);
function useBackendActor() {
  return useActor(createActor);
}
function AdminLogin() {
  const { isAuthenticated } = useAdminStore();
  const { isFetching: actorLoading, actor } = useBackendActor();
  const { data: hasPassword, isLoading: checkingPassword } = useHasAdminPassword();
  const login = useAdminLogin();
  const setPasswordMutation = useSetAdminPassword();
  const [password, setPasswordValue] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (isAuthenticated()) {
      window.location.href = "/admin/dashboard";
    }
  }, [isAuthenticated]);
  const isFirstTime = hasPassword === false;
  const isLoading = checkingPassword || actorLoading || !actor;
  const handleSubmit = (e) => {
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
              onError: (err) => setError(err.message || "Login failed after setup")
            });
          },
          onError: (err) => setError(err.message || "Failed to set password")
        }
      );
    } else {
      login.mutate(password, {
        onSuccess: () => {
          window.location.href = "/admin/dashboard";
        },
        onError: (err) => setError(err.message || "Incorrect password")
      });
    }
  };
  const isPending = login.isPending || setPasswordMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-slate-950 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center mb-4 shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 28, className: "text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-slate-100 tracking-tight", children: "Dammy's Wardrobe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-400 text-sm mt-1", children: "Admin Panel" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
        isFirstTime ? /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { size: 18, className: "text-indigo-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 18, className: "text-indigo-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-slate-100 text-lg", children: isLoading ? "Checking..." : isFirstTime ? "Set Admin Password" : "Admin Login" })
      ] }),
      isFirstTime && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-400 text-sm mb-6 leading-relaxed", children: "This is your first time accessing the admin panel. Create a secure password to get started." }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "space-y-5",
          "data-ocid": "admin-login-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "admin-password",
                  className: "text-slate-300 text-sm",
                  children: isFirstTime ? "New Password" : "Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "admin-password",
                    type: showPassword ? "text" : "password",
                    value: password,
                    onChange: (e) => {
                      setPasswordValue(e.target.value);
                      setError("");
                    },
                    placeholder: isFirstTime ? "Min. 8 characters" : "Enter password",
                    className: "bg-slate-800 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 pr-10",
                    autoComplete: isFirstTime ? "new-password" : "current-password",
                    required: true,
                    "data-ocid": "admin-password-input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowPassword(!showPassword),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors",
                    "aria-label": showPassword ? "Hide password" : "Show password",
                    children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                  }
                )
              ] })
            ] }),
            isFirstTime && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "confirm-password",
                  className: "text-slate-300 text-sm",
                  children: "Confirm Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "confirm-password",
                  type: showPassword ? "text" : "password",
                  value: confirmPassword,
                  onChange: (e) => {
                    setConfirmPassword(e.target.value);
                    setError("");
                  },
                  placeholder: "Repeat your password",
                  className: "bg-slate-800 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500",
                  autoComplete: "new-password",
                  required: true,
                  "data-ocid": "admin-confirm-password-input"
                }
              )
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm text-red-400 bg-red-950/50 border border-red-800/50 rounded-lg px-3 py-2",
                role: "alert",
                children: error
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending || !password,
                className: "w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 rounded-lg transition-smooth",
                "data-ocid": "admin-login-btn",
                children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" }),
                  isFirstTime ? "Setting up..." : "Logging in..."
                ] }) : isFirstTime ? "Set Password & Continue" : "Log In"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-slate-600 text-xs mt-6", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Dammy's Wardrobe. Admin access only."
    ] })
  ] }) });
}
export {
  AdminLogin
};
