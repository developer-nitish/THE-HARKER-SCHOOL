import React, { useEffect, useState } from "react";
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
  Plus,
  X,
  Briefcase,
  Calendar,
  BookOpen,
  Award,
  MessageSquare,
  Heart,
  Droplets,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";
const SUBJECTS_STORAGE_KEY = "ths_teacher_subjects";

const DEFAULT_SUBJECTS = [
  "Mathematics",
  "Science",
  "English",
  "Hindi",
  "Social Studies",
  "Computer Science & AI",
  "Robotics & STEM",
  "Space Education",
  "Financial Literacy",
  "Physical Education",
  "Art & Music",
];

const ROLES = [
  { value: "STUDENT", label: "Student" },
  { value: "TEACHER", label: "Teacher" },
  { value: "PARENT", label: "Parent" },
  { value: "STAFF", label: "Staff" },
  { value: "ADMIN", label: "Admin" },
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const STAFF_CATEGORIES = [
  "Accountant / Finance",
  "Office / Front Desk",
  "Transport / Bus Staff",
  "Lab Assistant",
  "Librarian",
  "Security",
  "Housekeeping / Maintenance",
  "Other Staff",
];

const INITIAL_LOGIN = {
  role: "STUDENT",
  identifier: "",
  password: "",
};

const INITIAL_SIGNUP = {
  role: "STUDENT",
  // Common / Student
  fullName: "",
  mobileNumber: "",
  email: "",
  dateOfBirth: "",
  admissionDate: "",
  parentMobileNumber: "",
  className: "",
  registrationNumber: "",
  bloodGroup: "",
  // Teacher
  selectedSubjectOption: "",
  customSubjectInput: "",
  subjects: [],
  employeeId: "",
  dateOfJoining: "",
  teacherMessage: "",
  interests: "",
  achievements: "",
  // Parent
  sonMobileNumber: "",
  occupation: "",
  // Staff
  staffCategory: "",
  workDetails: "",
  // Password
  password: "",
  confirmPassword: "",
};

const loadStoredSubjects = () => {
  try {
    const raw = localStorage.getItem(SUBJECTS_STORAGE_KEY);
    if (!raw) return DEFAULT_SUBJECTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_SUBJECTS;
    return Array.from(
      new Set([...DEFAULT_SUBJECTS, ...parsed.map((s) => String(s).trim()).filter(Boolean)])
    );
  } catch {
    return DEFAULT_SUBJECTS;
  }
};

const LoginSignupPage = ({ onAuthSuccess, onBackHome }) => {
  const [mode, setMode] = useState("login");
  const [loginForm, setLoginForm] = useState(INITIAL_LOGIN);
  const [signupForm, setSignupForm] = useState(INITIAL_SIGNUP);
  const [subjectOptions, setSubjectOptions] = useState(loadStoredSubjects);

  const [forgotIdentifier, setForgotIdentifier] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(SUBJECTS_STORAGE_KEY, JSON.stringify(subjectOptions));
    } catch {
      // Ignore storage quota errors
    }
  }, [subjectOptions]);

  const resetFeedback = () => setStatus(null);

  const handleBackClick = () => {
    if (onBackHome) {
      onBackHome();
    } else {
      window.location.href = "/";
    }
  };

  const handleRoleSwitch = (nextRole) => {
    resetFeedback();
    setSignupForm((prev) => ({
      ...INITIAL_SIGNUP,
      role: nextRole,
      fullName: prev.fullName,
      mobileNumber: prev.mobileNumber,
      email: prev.email,
    }));
  };

  const persistNewSubjectOption = (subjectName) => {
    const cleaned = subjectName.trim();
    if (!cleaned) return "";
    const existing = subjectOptions.find(
      (item) => item.toLowerCase() === cleaned.toLowerCase()
    );
    const canonical = existing || cleaned;
    if (!existing) {
      setSubjectOptions((prev) => [...prev, canonical]);
    }
    return canonical;
  };

  const handleAddSubjectToTeacher = () => {
    const candidate =
      signupForm.customSubjectInput.trim() || signupForm.selectedSubjectOption.trim();
    if (!candidate) return;

    const canonical = persistNewSubjectOption(candidate);
    setSignupForm((prev) => {
      const alreadyAdded = prev.subjects.some(
        (s) => s.toLowerCase() === canonical.toLowerCase()
      );
      return {
        ...prev,
        subjects: alreadyAdded ? prev.subjects : [...prev.subjects, canonical],
        selectedSubjectOption: "",
        customSubjectInput: "",
      };
    });
  };

  const handleRemoveTeacherSubject = (subjectToRemove) => {
    setSignupForm((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s !== subjectToRemove),
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    resetFeedback();

    if (!loginForm.identifier.trim() || !loginForm.password.trim()) {
      setStatus({
        type: "error",
        text: "Enter both your registration/employee ID or mobile number and your password.",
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
            ? `Backend (${API_BASE}) could not connect. Check if Spring Boot is running on port 8080.`
            : err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const validateSignup = (cleanMobile, cleanReg, cleanEmpId, cleanParentMob, cleanSonMob) => {
    const { role, password, confirmPassword, fullName, email } = signupForm;

    if (!fullName.trim()) {
      return "Full name is required.";
    }

    if (!/^[6-9][0-9]{9}$/.test(cleanMobile)) {
      return "Enter a valid 10-digit mobile number.";
    }

    if (role === "STUDENT") {
      if (!email.trim()) return "Gmail / Email is required for Student.";
      if (!signupForm.dateOfBirth) return "Date of birth is required.";
      if (!signupForm.admissionDate) return "Admission date is required.";
      if (!/^[6-9][0-9]{9}$/.test(cleanParentMob)) {
        return "Enter a valid 10-digit parent mobile number.";
      }
      if (!signupForm.className.trim()) return "Class is required.";
      if (cleanReg.length < 3) {
        return "Enter a registration number with at least 3 characters (e.g., THS-2026-001).";
      }
      if (!signupForm.bloodGroup) return "Select blood group.";
    }

    if (role === "TEACHER") {
      if (!email.trim()) return "Email is required for Teacher.";
      const pendingCustom = signupForm.customSubjectInput.trim();
      const effectiveSubjects =
        pendingCustom && !signupForm.subjects.includes(pendingCustom)
          ? [...signupForm.subjects, pendingCustom]
          : signupForm.subjects;
      if (effectiveSubjects.length === 0) {
        return "Select or add at least one subject for Teacher.";
      }
      if (!signupForm.className.trim()) return "Assigned class is required.";
      if (!cleanEmpId) return "Employee ID is required.";
      if (!signupForm.dateOfJoining) return "Date of joining is required.";
    }

    if (role === "PARENT") {
      if (!/^[6-9][0-9]{9}$/.test(cleanSonMob)) {
        return "Enter a valid 10-digit son/student mobile number.";
      }
      if (!signupForm.occupation.trim()) return "Occupation is required.";
    }

    if (role === "STAFF") {
      if (!cleanEmpId) return "Employee ID is required for Staff.";
      if (!signupForm.staffCategory) return "Select which staff category applies.";
      if (!signupForm.workDetails.trim()) return "Work details are required.";
    }

    if (role === "ADMIN") {
      if (!email.trim()) return "Email is required for Admin.";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters long.";
    }

    if (password !== confirmPassword) {
      return "Password and confirm password do not match.";
    }

    return null;
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    resetFeedback();

    const cleanReg = signupForm.registrationNumber.trim().toUpperCase();
    const cleanEmpId = signupForm.employeeId.trim().toUpperCase();
    const cleanMobile = signupForm.mobileNumber.replace(/\D/g, "");
    const cleanParentMob = signupForm.parentMobileNumber.replace(/\D/g, "");
    const cleanSonMob = signupForm.sonMobileNumber.replace(/\D/g, "");

    const validationError = validateSignup(
      cleanMobile,
      cleanReg,
      cleanEmpId,
      cleanParentMob,
      cleanSonMob
    );
    if (validationError) {
      setStatus({ type: "error", text: validationError });
      return;
    }

    // Ensure typed custom subject is saved in dropdown options before submit
    let finalSubjects = [...signupForm.subjects];
    const customTrimmed = signupForm.customSubjectInput.trim();
    if (customTrimmed) {
      const canonical = persistNewSubjectOption(customTrimmed);
      if (!finalSubjects.some((s) => s.toLowerCase() === canonical.toLowerCase())) {
        finalSubjects.push(canonical);
      }
    }

    const payload = {
      role: signupForm.role,
      fullName: signupForm.fullName.trim(),
      mobileNumber: cleanMobile,
      email: signupForm.email.trim(),
      password: signupForm.password,
      ...(signupForm.role === "STUDENT" && {
        dateOfBirth: signupForm.dateOfBirth,
        admissionDate: signupForm.admissionDate,
        parentMobileNumber: cleanParentMob,
        className: signupForm.className.trim(),
        registrationNumber: cleanReg,
        bloodGroup: signupForm.bloodGroup,
      }),
      ...(signupForm.role === "TEACHER" && {
        subjects: finalSubjects,
        className: signupForm.className.trim(),
        employeeId: cleanEmpId,
        dateOfJoining: signupForm.dateOfJoining,
        teacherMessage: signupForm.teacherMessage.trim(),
        interests: signupForm.interests.trim(),
        achievements: signupForm.achievements.trim(),
      }),
      ...(signupForm.role === "PARENT" && {
        sonMobileNumber: cleanSonMob,
        occupation: signupForm.occupation.trim(),
      }),
      ...(signupForm.role === "STAFF" && {
        employeeId: cleanEmpId,
        staffCategory: signupForm.staffCategory,
        workDetails: signupForm.workDetails.trim(),
      }),
    };

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Signup failed.");
      }

      const idSummary =
        data?.user?.registrationNumber ||
        data?.user?.employeeId ||
        data?.user?.role ||
        signupForm.role;

      setStatus({
        type: "success",
        text: `${data.message} (${idSummary}) | Mobile: ${cleanMobile}`,
      });
      setSignupForm(INITIAL_SIGNUP);
      setMode("login");
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.message === "Load failed" || err.message === "Failed to fetch"
            ? `Backend (${API_BASE}) could not connect. Check if Spring Boot is running on port 8080.`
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
        text: "Enter your registration number, employee ID, or mobile number.",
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
            ? `Backend (${API_BASE}) not connected.`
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
        text: "Enter the OTP and a new password that is at least 6 characters long.",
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
            ? `Backend (${API_BASE}) not connected.`
            : err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const renderRoleSpecificFields = () => {
    switch (signupForm.role) {
      case "STUDENT":
        return (
          <>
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
                  placeholder="Student full name"
                  value={signupForm.fullName}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Mobile Number *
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
                    setSignupForm((prev) => ({ ...prev, mobileNumber: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Gmail / Email *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Mail size={15} className="text-secondary" />
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="student@gmail.com"
                  value={signupForm.email}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Parent Mobile Number *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Phone size={15} className="text-secondary" />
                </span>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="10-digit parent mobile"
                  value={signupForm.parentMobileNumber}
                  onChange={(e) =>
                    setSignupForm((prev) => ({
                      ...prev,
                      parentMobileNumber: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Date of Birth *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Calendar size={15} className="text-secondary" />
                </span>
                <input
                  type="date"
                  className="form-control"
                  value={signupForm.dateOfBirth}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, dateOfBirth: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Admission Date *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Calendar size={15} className="text-secondary" />
                </span>
                <input
                  type="date"
                  className="form-control"
                  value={signupForm.admissionDate}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, admissionDate: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label small fw-semibold">
                Class *
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Grade 8 / Class 6"
                value={signupForm.className}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, className: e.target.value }))
                }
                required
              />
            </div>

            <div className="col-12 col-md-5">
              <label className="form-label small fw-semibold">
                Registration Number (Reg No) *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <KeyRound size={15} className="text-secondary" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. THS-2026-001"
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

            <div className="col-12 col-md-3">
              <label className="form-label small fw-semibold">
                Blood Group *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Droplets size={15} className="text-danger" />
                </span>
                <select
                  className="form-select"
                  value={signupForm.bloodGroup}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, bloodGroup: e.target.value }))
                  }
                  required
                >
                  <option value="">Select</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        );

      case "TEACHER":
        return (
          <>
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
                  placeholder="Teacher full name"
                  value={signupForm.fullName}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Mobile Number *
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
                    setSignupForm((prev) => ({ ...prev, mobileNumber: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Email *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Mail size={15} className="text-secondary" />
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="teacher@theharkerschool.in"
                  value={signupForm.email}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Class *
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Grade 7 & 8 / Primary"
                value={signupForm.className}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, className: e.target.value }))
                }
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Employee ID *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <KeyRound size={15} className="text-secondary" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. THS-EMP-012"
                  value={signupForm.employeeId}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, employeeId: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Date of Joining *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Calendar size={15} className="text-secondary" />
                </span>
                <input
                  type="date"
                  className="form-control"
                  value={signupForm.dateOfJoining}
                  onChange={(e) =>
                    setSignupForm((prev) => ({
                      ...prev,
                      dateOfJoining: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>

            {/* Multiple Subjects: Dropdown + Save to Dropdown */}
            <div className="col-12">
              <label className="form-label small fw-semibold d-flex align-items-center gap-1">
                <BookOpen size={14} className="text-success" />
                <span>Subjects (Multiple allowed — new subject auto-saves to dropdown) *</span>
              </label>

              <div className="row g-2 mb-2">
                <div className="col-12 col-md-5">
                  <select
                    className="form-select"
                    value={signupForm.selectedSubjectOption}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSignupForm((prev) => ({
                        ...prev,
                        selectedSubjectOption: val,
                        subjects:
                          val &&
                          !prev.subjects.some((s) => s.toLowerCase() === val.toLowerCase())
                            ? [...prev.subjects, val]
                            : prev.subjects,
                      }));
                    }}
                  >
                    <option value="">Select subject from list</option>
                    {subjectOptions.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-sm-8 col-md-5">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Or type new subject (e.g. Vedic Maths)"
                    value={signupForm.customSubjectInput}
                    onChange={(e) =>
                      setSignupForm((prev) => ({
                        ...prev,
                        customSubjectInput: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSubjectToTeacher();
                      }
                    }}
                  />
                </div>

                <div className="col-12 col-sm-4 col-md-2">
                  <button
                    type="button"
                    onClick={handleAddSubjectToTeacher}
                    className="btn btn-outline-success w-100 fw-semibold d-inline-flex align-items-center justify-content-center gap-1"
                  >
                    <Plus size={15} />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {signupForm.subjects.length > 0 && (
                <div className="d-flex flex-wrap gap-2 p-2 rounded-3 bg-light border">
                  {signupForm.subjects.map((sub) => (
                    <span
                      key={sub}
                      className="badge text-bg-white border text-dark px-2 py-2 d-inline-flex align-items-center gap-1 fw-semibold"
                    >
                      <span>{sub}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTeacherSubject(sub)}
                        className="btn btn-link p-0 text-danger lh-1"
                        aria-label={`Remove ${sub}`}
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold d-flex align-items-center gap-1">
                <Heart size={14} className="text-danger" />
                <span>Interest</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Robotics, Astronomy, Debate"
                value={signupForm.interests}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, interests: e.target.value }))
                }
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold d-flex align-items-center gap-1">
                <Award size={14} className="text-warning" />
                <span>Any Achievement</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Best Educator Award, Olympiad Mentor"
                value={signupForm.achievements}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, achievements: e.target.value }))
                }
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-semibold d-flex align-items-center gap-1">
                <MessageSquare size={14} className="text-secondary" />
                <span>Teacher Message</span>
              </label>
              <textarea
                rows={2}
                className="form-control"
                placeholder="Write a brief teaching note or message for students/parents..."
                value={signupForm.teacherMessage}
                onChange={(e) =>
                  setSignupForm((prev) => ({
                    ...prev,
                    teacherMessage: e.target.value,
                  }))
                }
              />
            </div>
          </>
        );

      case "PARENT":
        return (
          <>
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
                  placeholder="Parent full name"
                  value={signupForm.fullName}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Mobile Number *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Phone size={15} className="text-secondary" />
                </span>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="10-digit parent mobile"
                  value={signupForm.mobileNumber}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, mobileNumber: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Son / Student Mobile Number *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Phone size={15} className="text-secondary" />
                </span>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="10-digit student mobile"
                  value={signupForm.sonMobileNumber}
                  onChange={(e) =>
                    setSignupForm((prev) => ({
                      ...prev,
                      sonMobileNumber: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold d-flex align-items-center gap-1">
                <Briefcase size={14} className="text-secondary" />
                <span>Occupation *</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Business, Engineer, Doctor, Service"
                value={signupForm.occupation}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, occupation: e.target.value }))
                }
                required
              />
            </div>

            <div className="col-12">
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
                  placeholder="parent@example.com"
                  value={signupForm.email}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
            </div>
          </>
        );

      case "STAFF":
        return (
          <>
            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Name *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <User size={15} className="text-secondary" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Staff full name"
                  value={signupForm.fullName}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Mobile Number *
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
                    setSignupForm((prev) => ({ ...prev, mobileNumber: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Employee ID (Emp ID) *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <KeyRound size={15} className="text-secondary" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. THS-STF-024"
                  value={signupForm.employeeId}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, employeeId: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Select Which Staff *
              </label>
              <select
                className="form-select"
                value={signupForm.staffCategory}
                onChange={(e) =>
                  setSignupForm((prev) => ({
                    ...prev,
                    staffCategory: e.target.value,
                  }))
                }
                required
              >
                <option value="">Select staff role</option>
                {STAFF_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label className="form-label small fw-semibold">
                Work Details *
              </label>
              <textarea
                rows={2}
                className="form-control"
                placeholder="Describe assigned duties, shift, or work details..."
                value={signupForm.workDetails}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, workDetails: e.target.value }))
                }
                required
              />
            </div>

            <div className="col-12">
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
                  placeholder="staff@theharkerschool.in"
                  value={signupForm.email}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
            </div>
          </>
        );

      case "ADMIN":
      default:
        return (
          <>
            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Name *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <User size={15} className="text-secondary" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Admin full name"
                  value={signupForm.fullName}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label small fw-semibold">
                Mobile Number *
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
                    setSignupForm((prev) => ({ ...prev, mobileNumber: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="col-12">
              <label className="form-label small fw-semibold">
                Email *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Mail size={15} className="text-secondary" />
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="admin@theharkerschool.in"
                  value={signupForm.email}
                  onChange={(e) =>
                    setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  required
                />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <section
      id="login"
      className="py-5 bg-light border-top min-vh-100"
      aria-label="The Harker School Login, Signup and Forgot Password Portal"
    >
      <div className="container py-2">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8 col-xl-7">
            <div className="mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
              <button
                type="button"
                onClick={handleBackClick}
                className="btn btn-sm btn-outline-success fw-semibold"
              >
                ← Back to Home
              </button>
              <span className="text-secondary small">
                Keni More, Khizersarai (Gaya Ji) • PIN 824233
              </span>
            </div>

            <div className="harker-3d-card p-4 p-md-5 bg-white rounded-4 shadow-sm border">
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
                  {mode === "signup"
                    ? "Role select karein — Student, Teacher, Parent, Staff aur Admin ke hisab se fields dynamic update honge."
                    : "Registration / Employee ID ya Mobile Number se login karein."}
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
                      Registration / Employee ID or Mobile Number *
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-white">
                        <KeyRound size={16} className="text-secondary" />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. THS-2026-001, THS-EMP-012 or 7544044176"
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
                  <div className="mb-4 p-3 rounded-3 bg-light border">
                    <label className="form-label small fw-bold text-dark mb-2">
                      Select Account Role *
                    </label>
                    <div className="d-flex flex-wrap gap-2">
                      {ROLES.map((r) => {
                        const active = signupForm.role === r.value;
                        return (
                          <button
                            key={r.value}
                            type="button"
                            onClick={() => handleRoleSwitch(r.value)}
                            className={`btn btn-sm px-3 py-2 fw-semibold ${
                              active ? "btn-success text-white" : "btn-white bg-white border text-dark"
                            }`}
                          >
                            {r.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="row g-3">
                    {renderRoleSpecificFields()}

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
                          setSignupForm((prev) => ({ ...prev, password: e.target.value }))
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
                          {loading ? "Saving to MongoDB..." : `Create ${signupForm.role} Account`}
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
                      Registered Mobile Number, Reg No or Employee ID *
                    </label>
                    <div className="input-group mb-2">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. THS-2026-101, THS-EMP-012 or 7544044176"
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