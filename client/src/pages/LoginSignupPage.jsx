import React, { useState } from "react";
import {
  LogIn,
  UserPlus,
  ShieldCheck,
  GraduationCap,
  Lock,
  Phone,
  User,
  KeyRound,
  Mail,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  RotateCcw,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

const ROLES = [
  { value: "STUDENT", label: "Student" },
  { value: "FACULTY", label: "Faculty" },
  { value: "PARENT", label: "Parent" },
  { value: "ADMIN", label: "Admin" },
];

const INITIAL_LOGIN = {
  role: "STUDENT",
  identifier: "",
  password: "",
};

const INITIAL_SIGNUP = {
  role: "STUDENT",
  registrationNumber: "",
  mobileNumber: "",
  fullName: "",
  email: "",
  classOrDepartment: "",
  password: "",
  confirmPassword: "",
};

const LoginSignupPage = ({ onAuthSuccess, onBackHome }) => {
  const [mode, setMode] = useState("login");
  const [loginForm, setLoginForm] = useState(INITIAL_LOGIN);
  const [signupForm, setSignupForm] = useState(INITIAL_SIGNUP);
  const [forgotIdentifier, setForgotIdentifier] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const resetFeedback = () => setStatus(null);

  const handleBackClick = () => {
    if (onBackHome) {
      onBackHome();
    } else {
      window.location.href = "/";
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    resetFeedback();

    if (!loginForm.identifier.trim() || !loginForm.password.trim()) {
      setStatus({
        type: "error",
        text: "Registration Number ya Mobile Number aur Password dono bharein.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Login failed.");
      }

      const authPayload = {
        ...data.user,
        token: data.token,
      };
      localStorage.setItem("ths_auth_user", JSON.stringify(authPayload));
      if (onAuthSuccess) {
        onAuthSuccess(authPayload);
      }

      setStatus({
        type: "success",
        text: `${data.user.fullName} (${data.user.role}) — ${data.message}`,
      });
      setLoginForm(INITIAL_LOGIN);
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.message === "Load failed" || err.message === "Failed to fetch"
            ? `Backend (${API_BASE}) se connect nahi ho paya. Check karein ki Spring Boot port 8080 par chal raha hai.`
            : err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    resetFeedback();

    const cleanReg = signupForm.registrationNumber.trim().toUpperCase();
    const cleanMobile = signupForm.mobileNumber.replace(/\D/g, "");

    if (cleanReg.length < 3) {
      setStatus({
        type: "error",
        text: "Registration Number kam se kam 3 characters ka dalein (e.g. THS-2026-001).",
      });
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(cleanMobile)) {
      setStatus({
        type: "error",
        text: "Valid 10-digit Mobile Number dalein (6-9 se start).",
      });
      return;
    }

    if (signupForm.password.length < 6) {
      setStatus({
        type: "error",
        text: "Password kam se kam 6 characters ka hona chahiye.",
      });
      return;
    }

    if (signupForm.password !== signupForm.confirmPassword) {
      setStatus({
        type: "error",
        text: "Password aur Confirm Password match nahi kar rahe hain.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: signupForm.role,
          registrationNumber: cleanReg,
          mobileNumber: cleanMobile,
          fullName: signupForm.fullName.trim(),
          email: signupForm.email.trim(),
          classOrDepartment: signupForm.classOrDepartment.trim(),
          password: signupForm.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Signup failed.");
      }

      setStatus({
        type: "success",
        text: `${data.message} Reg No: ${data.user.registrationNumber} | Mobile: ${data.user.mobileNumber}`,
      });
      setSignupForm(INITIAL_SIGNUP);
      setMode("login");
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.message === "Load failed" || err.message === "Failed to fetch"
            ? `Backend (${API_BASE}) se connect nahi ho paya. Check karein ki Spring Boot port 8080 par chal raha hai.`
            : err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    resetFeedback();

    if (!forgotIdentifier.trim()) {
      setStatus({
        type: "error",
        text: "Registration Number ya Mobile Number enter karein.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: forgotIdentifier.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "OTP request failed.");
      }

      setOtpRequested(true);
      if (data.resetOtp) {
        setResetOtp(data.resetOtp);
      }
      setStatus({
        type: "success",
        text: `${data.message}${data.resetOtp ? ` (OTP: ${data.resetOtp})` : ""}`,
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.message === "Load failed" || err.message === "Failed to fetch"
            ? `Backend (${API_BASE}) se connect nahi ho paya.`
            : err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    resetFeedback();

    if (!resetOtp.trim() || newPassword.length < 6) {
      setStatus({
        type: "error",
        text: "OTP aur kam se kam 6 character ka New Password dein.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: forgotIdentifier.trim(),
          otp: resetOtp.trim(),
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setStatus({
        type: "success",
        text: data.message,
      });
      setOtpRequested(false);
      setForgotIdentifier("");
      setResetOtp("");
      setNewPassword("");
      setMode("login");
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.message === "Load failed" || err.message === "Failed to fetch"
            ? `Backend (${API_BASE}) se connect nahi ho paya.`
            : err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="login"
      className="py-5 bg-light border-top min-vh-100"
      aria-label="Login, Signup and Forgot Password Portal"
    >
      <div className="container py-2">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-7 col-xl-6">
            <div className="mb-3">
              <button
                type="button"
                onClick={handleBackClick}
                className="btn btn-sm btn-outline-success fw-semibold"
              >
                ← Back to Home
              </button>
            </div>

            <div className="harker-3d-card p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="badge rounded-pill text-bg-light border text-success fw-bold px-3 py-2 mb-2 d-inline-flex align-items-center gap-1">
                  <GraduationCap size={15} className="text-warning" />
                  <span>THE HARKER SCHOOL PORTAL</span>
                </span>
                <h2 className="fw-bold text-dark mt-1 mb-1">
                  {mode === "login"
                    ? "Portal Login"
                    : mode === "signup"
                    ? "Create Account"
                    : "Forgot Password"}
                </h2>
                <p className="text-secondary small mb-0">
                  Registration Number aur Mobile Number primary unique IDs hain.
                </p>
              </div>

              <div className="p-1 rounded-3 bg-light border mb-4">
                <div className="row g-2 m-0">
                  <div className="col-4 p-0 pe-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("login");
                        resetFeedback();
                      }}
                      className={`btn btn-sm w-100 fw-semibold d-inline-flex align-items-center justify-content-center gap-1 ${
                        mode === "login"
                          ? "btn-success text-white"
                          : "btn-light text-dark"
                      }`}
                    >
                      <LogIn size={15} />
                      <span>Login</span>
                    </button>
                  </div>
                  <div className="col-4 p-0 px-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signup");
                        resetFeedback();
                      }}
                      className={`btn btn-sm w-100 fw-semibold d-inline-flex align-items-center justify-content-center gap-1 ${
                        mode === "signup"
                          ? "btn-success text-white"
                          : "btn-light text-dark"
                      }`}
                    >
                      <UserPlus size={15} />
                      <span>Signup</span>
                    </button>
                  </div>
                  <div className="col-4 p-0 ps-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("forgot");
                        resetFeedback();
                      }}
                      className={`btn btn-sm w-100 fw-semibold d-inline-flex align-items-center justify-content-center gap-1 ${
                        mode === "forgot"
                          ? "btn-success text-white"
                          : "btn-light text-dark"
                      }`}
                    >
                      <RotateCcw size={15} />
                      <span>Forgot</span>
                    </button>
                  </div>
                </div>
              </div>

              {status && (
                <div
                  className={`alert d-flex align-items-start gap-2 small ${
                    status.type === "success" ? "alert-success" : "alert-danger"
                  }`}
                  role="alert"
                >
                  {status.type === "success" ? (
                    <CheckCircle2 size={18} className="flex-shrink-0 mt-1" />
                  ) : (
                    <AlertCircle size={18} className="flex-shrink-0 mt-1" />
                  )}
                  <div>{status.text}</div>
                </div>
              )}

              {mode === "login" && (
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Select Role *
                    </label>
                    <select
                      className="form-select"
                      value={loginForm.role}
                      onChange={(e) =>
                        setLoginForm((prev) => ({
                          ...prev,
                          role: e.target.value,
                        }))
                      }
                    >
                      {ROLES.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Registration Number or Mobile Number *
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-white">
                        <KeyRound size={16} className="text-secondary" />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. THS-2026-001 or 7544044176"
                        value={loginForm.identifier}
                        onChange={(e) =>
                          setLoginForm((prev) => ({
                            ...prev,
                            identifier: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Password *
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-white">
                        <Lock size={16} className="text-secondary" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        placeholder="Enter password"
                        value={loginForm.password}
                        onChange={(e) =>
                          setLoginForm((prev) => ({
                            ...prev,
                            password: e.target.value,
                          }))
                        }
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end mb-3">
                    <button
                      type="button"
                      className="btn btn-link p-0 small text-success fw-semibold text-decoration-none"
                      onClick={() => {
                        setMode("forgot");
                        resetFeedback();
                      }}
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn harker-btn-gold w-100 py-3 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <ShieldCheck size={17} />
                    <span>{loading ? "Signing In..." : "Login"}</span>
                  </button>
                </form>
              )}

              {mode === "signup" && (
                <form onSubmit={handleSignupSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-md-4">
                      <label className="form-label small fw-semibold">
                        Role *
                      </label>
                      <select
                        className="form-select"
                        value={signupForm.role}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            role: e.target.value,
                          }))
                        }
                      >
                        {ROLES.map((r) => (
                          <option key={r.value} value={r.value}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12 col-md-8">
                      <label className="form-label small fw-semibold">
                        Registration Number (Unique Primary) *
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white">
                          <KeyRound size={15} className="text-secondary" />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. THS-2026-101"
                          value={signupForm.registrationNumber}
                          onChange={(e) =>
                            setSignupForm((prev) => ({
                              ...prev,
                              registrationNumber: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Mobile Number (Unique Primary) *
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white">
                          <Phone size={15} className="text-secondary" />
                        </span>
                        <input
                          type="tel"
                          className="form-control"
                          placeholder="10-digit mobile number"
                          value={signupForm.mobileNumber}
                          onChange={(e) =>
                            setSignupForm((prev) => ({
                              ...prev,
                              mobileNumber: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Full Name *
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white">
                          <User size={15} className="text-secondary" />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter full name"
                          value={signupForm.fullName}
                          onChange={(e) =>
                            setSignupForm((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Class / Department
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. Grade 8 / Science / Admin"
                        value={signupForm.classOrDepartment}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            classOrDepartment: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Email (Optional)
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-white">
                          <Mail size={15} className="text-secondary" />
                        </span>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="name@example.com"
                          value={signupForm.email}
                          onChange={(e) =>
                            setSignupForm((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Password *
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Min. 6 characters"
                        value={signupForm.password}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            password: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Confirm Password *
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Re-enter password"
                        value={signupForm.confirmPassword}
                        onChange={(e) =>
                          setSignupForm((prev) => ({
                            ...prev,
                            confirmPassword: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>

                    <div className="col-12 pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn harker-btn-gold w-100 py-3 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                      >
                        <UserPlus size={17} />
                        <span>
                          {loading ? "Saving to MongoDB..." : "Create Account"}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {mode === "forgot" && (
                <div>
                  <form onSubmit={handleSendOtp} className="mb-3">
                    <label className="form-label small fw-semibold">
                      Registered Mobile Number or Registration Number *
                    </label>
                    <div className="input-group mb-2">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. THS-2026-101 or 7544044176"
                        value={forgotIdentifier}
                        onChange={(e) => setForgotIdentifier(e.target.value)}
                        required
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-success fw-semibold"
                      >
                        {loading ? "Sending..." : "Send OTP"}
                      </button>
                    </div>
                  </form>

                  {otpRequested && (
                    <form onSubmit={handleResetPassword} className="pt-3 border-top">
                      <div className="mb-3">
                        <label className="form-label small fw-semibold">
                          Enter 6-Digit OTP *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="6-digit OTP"
                          value={resetOtp}
                          onChange={(e) => setResetOtp(e.target.value)}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label small fw-semibold">
                          New Password *
                        </label>
                        <input
                          type="password"
                          className="form-control"
                          placeholder="Min. 6 characters"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn harker-btn-gold w-100 py-2 fw-semibold"
                      >
                        {loading ? "Updating Password..." : "Reset Password"}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginSignupPage;