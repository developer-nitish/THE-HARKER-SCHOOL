import React, { useState, useEffect, useCallback } from "react";
import {
  ShieldCheck,
  Users,
  PhoneCall,
  UserCheck,
  BellPlus,
  HelpCircle,
  FileText,
  Award,
  CalendarClock,
  Trash2,
  LogOut,
  Search,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

const CLASS_FILTERS = [
  "ALL",
  "Pre-Primary - Grade 5",
  "Grade 6 - 8",
  "Grade 9 - 12",
  "Administration / Academics",
];

const INITIAL_NOTICE = {
  title: "",
  category: "Academic Circular",
  targetAudience: "All Students & Parents",
  classFilter: "ALL",
  description: "",
};

const INITIAL_QUIZ = {
  title: "",
  subject: "",
  className: "Grade 6 - 8",
  quizDate: "",
  totalQuestions: "10",
  scoreOrStatus: "Scheduled",
};

const INITIAL_ASSIGNMENT = {
  title: "",
  subject: "",
  className: "Grade 6 - 8",
  dueDate: "",
  description: "",
  status: "Open",
};

const INITIAL_RESULT = {
  registrationNumber: "",
  studentName: "",
  className: "Grade 6 - 8",
  examTerm: "Half-Yearly Exam 2026",
  subject: "All Subjects",
  marksObtained: "",
  maxMarks: "100",
};

const INITIAL_SCHEDULE = {
  dayOfWeek: "Monday",
  timeSlot: "09:00 AM - 09:45 AM",
  subject: "",
  className: "Grade 6 - 8",
  teacherName: "",
  roomOrLab: "Room 101",
};

const AdminDashboardPage = ({ user, onLogout, onBackHome }) => {
  const [activeTab, setActiveTab] = useState("directory");

  const [usersList, setUsersList] = useState([]);
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [classFilter, setClassFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCallTarget, setActiveCallTarget] = useState(null);

  const [notices, setNotices] = useState([]);
  const [results, setResults] = useState([]);
  const [resultClassFilter, setResultClassFilter] = useState("ALL");

  const [noticeForm, setNoticeForm] = useState(INITIAL_NOTICE);
  const [quizForm, setQuizForm] = useState(INITIAL_QUIZ);
  const [assignmentForm, setAssignmentForm] = useState(INITIAL_ASSIGNMENT);
  const [resultForm, setResultForm] = useState(INITIAL_RESULT);
  const [scheduleForm, setScheduleForm] = useState(INITIAL_SCHEDULE);

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const loadAdminData = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (roleFilter !== "ALL") params.set("role", roleFilter);
      if (classFilter !== "ALL") params.set("classOrDepartment", classFilter);

      const [uRes, nRes, rRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/users?${params.toString()}`),
        fetch(`${API_BASE}/api/notices`),
        fetch(`${API_BASE}/api/results`),
      ]);

      if (uRes.ok) setUsersList(await uRes.json());
      if (nRes.ok) setNotices(await nRes.json());
      if (rRes.ok) setResults(await rRes.json());
    } catch {
      // ignore network error when backend is offline
    }
  }, [roleFilter, classFilter]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleToggleApproval = async (targetUser, approve) => {
    setFeedback(null);
    try {
      const res = await fetch(`${API_BASE}/api/admin/users/${targetUser.id}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: approve }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Approval update failed.");
      setFeedback({ type: "success", text: data.message });
      loadAdminData();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await fetch(`${API_BASE}/api/admin/users/${id}`, { method: "DELETE" });
      setFeedback({ type: "success", text: "User record deleted." });
      loadAdminData();
    } catch {
      // ignore
    }
  };

  const triggerCall = (person) => {
    setActiveCallTarget(person);
    if (person?.mobileNumber) {
      window.location.href = `tel:${person.mobileNumber}`;
    }
  };

  const handlePublishNotice = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const audienceLabel =
        noticeForm.classFilter === "ALL"
          ? noticeForm.targetAudience
          : `${noticeForm.classFilter} (${noticeForm.targetAudience})`;

      const res = await fetch(`${API_BASE}/api/admin/notices`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: noticeForm.title,
          category: noticeForm.category,
          targetAudience: audienceLabel,
          description: noticeForm.description,
          publishedBy: user?.fullName || "Admin",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to publish notice.");

      setFeedback({ type: "success", text: "Notice publish ho gaya hai!" });
      setNoticeForm(INITIAL_NOTICE);
      loadAdminData();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNotice = async (id) => {
    try {
      await fetch(`${API_BASE}/api/admin/notices/${id}`, { method: "DELETE" });
      loadAdminData();
    } catch {
      // ignore
    }
  };

  const handlePublishQuiz = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/portal/quizzes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...quizForm,
          totalQuestions: Number(quizForm.totalQuestions) || 10,
          createdBy: user?.fullName || "Admin",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to publish quiz.");

      setFeedback({ type: "success", text: `Quiz "${data.quiz?.title || quizForm.title}" publish ho gaya!` });
      setQuizForm(INITIAL_QUIZ);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handlePublishAssignment = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/portal/assignments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...assignmentForm,
          assignedBy: user?.fullName || "Admin",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to publish assignment.");

      setFeedback({
        type: "success",
        text: `Assignment "${data.assignment?.title || assignmentForm.title}" publish ho gaya!`,
      });
      setAssignmentForm(INITIAL_ASSIGNMENT);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handlePublishResult = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/results`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...resultForm,
          registrationNumber: resultForm.registrationNumber.trim().toUpperCase(),
          marksObtained: Number(resultForm.marksObtained),
          maxMarks: Number(resultForm.maxMarks),
          publishedBy: user?.fullName || "Admin",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to publish result.");

      const pub = data.result || {};
      setFeedback({
        type: "success",
        text: `Result published (${pub.percentage ?? ""}% - Grade ${pub.grade ?? ""})!`,
      });
      setResultForm(INITIAL_RESULT);
      loadAdminData();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteResult = async (id) => {
    try {
      await fetch(`${API_BASE}/api/admin/results/${id}`, { method: "DELETE" });
      loadAdminData();
    } catch {
      // ignore
    }
  };

  const handlePublishSchedule = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/portal/schedules`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scheduleForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add schedule.");

      setFeedback({
        type: "success",
        text: `Class schedule (${data.schedule?.dayOfWeek || scheduleForm.dayOfWeek} - ${data.schedule?.subject || scheduleForm.subject}) save ho gaya!`,
      });
      setScheduleForm(INITIAL_SCHEDULE);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = usersList.filter((u) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      (u.fullName || "").toLowerCase().includes(q) ||
      (u.registrationNumber || "").toLowerCase().includes(q) ||
      (u.mobileNumber || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.classOrDepartment || "").toLowerCase().includes(q)
    );
  });

  const pendingFacultyCount = usersList.filter(
    (u) => u.role === "FACULTY" && !u.approvedByAdmin
  ).length;

  const parentsList = usersList.filter((u) => u.role === "PARENT");

  const visibleResults = results.filter((r) => {
    if (resultClassFilter === "ALL") return true;
    return (r.className || "").toLowerCase().includes(resultClassFilter.toLowerCase());
  });

  return (
    <section className="py-5 bg-light border-top min-vh-100">
      <div className="container py-2">
        <div className="harker-3d-card p-4 mb-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge rounded-pill bg-success text-white px-3 py-2 mb-2 d-inline-flex align-items-center gap-1">
              <ShieldCheck size={14} />
              <span>ADMIN SUPER CONTROL PANEL</span>
            </span>
            <h2 className="fw-bold text-dark mb-1">
              The Harker School - Super Admin Desk
            </h2>
            <p className="small text-secondary mb-0">
              Admin: <strong>{user?.fullName || "Admin"}</strong> - Pending
              Teacher Approvals: <strong>{pendingFacultyCount}</strong> - Parents:{" "}
              <strong>{parentsList.length}</strong>
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="btn btn-sm btn-outline-success fw-semibold"
              >
                Back to Home
              </button>
            )}
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="btn btn-sm btn-outline-danger fw-semibold d-inline-flex align-items-center gap-1"
              >
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            )}
          </div>
        </div>

        {activeCallTarget && (
          <div className="alert alert-info d-flex flex-wrap justify-content-between align-items-center gap-2 small mb-4">
            <div className="d-flex align-items-center gap-2">
              <PhoneCall size={16} />
              <span>
                Calling <strong>{activeCallTarget.fullName}</strong> (
                {activeCallTarget.role}) -{" "}
                <strong>{activeCallTarget.mobileNumber}</strong>
              </span>
            </div>
            <div className="d-flex gap-2">
              <a
                href={`tel:${activeCallTarget.mobileNumber}`}
                className="btn btn-sm btn-success fw-semibold"
              >
                Dial Now
              </a>
              <button
                type="button"
                className="btn btn-sm btn-outline-dark"
                onClick={() => setActiveCallTarget(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}

        <div className="d-flex flex-wrap gap-2 mb-4">
          <button
            type="button"
            onClick={() => {
              setActiveTab("directory");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "directory" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <Users size={15} />
            <span>Teachers, Staff, Students &amp; Parents ({usersList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("parents");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "parents" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <UserCheck size={15} />
            <span>Parents View ({parentsList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("notices");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "notices" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <BellPlus size={15} />
            <span>Publish Notice ({notices.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("quizzes");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "quizzes" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <HelpCircle size={15} />
            <span>Publish Quiz</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("assignments");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "assignments" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <FileText size={15} />
            <span>Assignments</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("results");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "results" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <Award size={15} />
            <span>Results ({results.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("schedule");
              setFeedback(null);
            }}
            className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
              activeTab === "schedule" ? "btn-success text-white" : "btn-white border"
            }`}
          >
            <CalendarClock size={15} />
            <span>Schedule</span>
          </button>
        </div>

        {feedback && (
          <div
            className={`alert small ${
              feedback.type === "success" ? "alert-success" : "alert-danger"
            }`}
          >
            {feedback.text}
          </div>
        )}

        {activeTab === "directory" && (
          <div className="harker-3d-card p-4">
            <div className="row g-2 mb-3 align-items-center">
              <div className="col-12 col-md-3">
                <label className="form-label small fw-semibold mb-1">
                  Role Filter
                </label>
                <select
                  className="form-select form-select-sm"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="ALL">All Roles</option>
                  <option value="FACULTY">Teachers / Staff (FACULTY)</option>
                  <option value="STUDENT">Students (STUDENT)</option>
                  <option value="PARENT">Parents (PARENT)</option>
                  <option value="ADMIN">Admins (ADMIN)</option>
                </select>
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label small fw-semibold mb-1">
                  Class / Grade Filter
                </label>
                <select
                  className="form-select form-select-sm"
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                >
                  {CLASS_FILTERS.map((c) => (
                    <option key={c} value={c}>
                      {c === "ALL" ? "All Classes / Grades" : c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-md-5">
                <label className="form-label small fw-semibold mb-1">
                  Search Name / Reg. No. / Mobile
                </label>
                <div className="input-group input-group-sm">
                  <span className="input-group-text bg-white">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {filteredUsers.length === 0 ? (
              <p className="text-secondary small mb-0">
                Is filter ke mutabik koi profile nahi mila.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-sm small align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Role</th>
                      <th>Reg. No.</th>
                      <th>Full Name</th>
                      <th>Class / Grade / Dept</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>Access Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((person) => (
                      <tr key={person.id}>
                        <td>
                          <span className="badge bg-dark">{person.role}</span>
                        </td>
                        <td className="fw-semibold">{person.registrationNumber}</td>
                        <td className="fw-bold text-dark">{person.fullName}</td>
                        <td>{person.classOrDepartment || "-"}</td>
                        <td>{person.mobileNumber}</td>
                        <td>{person.email || "-"}</td>
                        <td>
                          {person.approvedByAdmin ? (
                            <span className="badge bg-success d-inline-flex align-items-center gap-1">
                              <CheckCircle2 size={12} /> Allowed
                            </span>
                          ) : (
                            <span className="badge bg-warning text-dark d-inline-flex align-items-center gap-1">
                              <XCircle size={12} /> Pending Approval
                            </span>
                          )}
                        </td>
                        <td>
                          <div className="d-flex flex-wrap gap-1">
                            <button
                              type="button"
                              onClick={() => triggerCall(person)}
                              className="btn btn-sm btn-outline-primary py-0 px-2 d-inline-flex align-items-center gap-1"
                            >
                              <PhoneCall size={12} />
                              <span>Call</span>
                            </button>

                            {person.role === "FACULTY" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleApproval(person, !person.approvedByAdmin)
                                }
                                className={`btn btn-sm py-0 px-2 ${
                                  person.approvedByAdmin
                                    ? "btn-outline-warning text-dark"
                                    : "btn-success text-white"
                                }`}
                              >
                                {person.approvedByAdmin ? "Revoke" : "Allow Access"}
                              </button>
                            )}

                            {person.role !== "ADMIN" && (
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(person.id)}
                                className="btn btn-sm btn-outline-danger py-0 px-2"
                                aria-label="Delete user"
                              >
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "parents" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">
              Parents Directory &amp; Calling
            </h3>
            {parentsList.length === 0 ? (
              <p className="text-secondary small mb-0">
                Abhi koi Parent account registered nahi hai.
              </p>
            ) : (
              <div className="row g-3">
                {parentsList.map((parent) => (
                  <div key={parent.id} className="col-12 col-md-6 col-lg-4">
                    <div className="p-3 rounded-3 border bg-light h-100 d-flex flex-column justify-content-between gap-2">
                      <div>
                        <span className="badge bg-success mb-1">PARENT</span>
                        <h4 className="h6 fw-bold text-dark mb-1">
                          {parent.fullName}
                        </h4>
                        <div className="small text-secondary">
                          <div>Reg. No: <strong>{parent.registrationNumber}</strong></div>
                          <div>Ward / Class: <strong>{parent.classOrDepartment || "-"}</strong></div>
                          <div>Mobile: <strong>{parent.mobileNumber}</strong></div>
                          <div>Email: <strong>{parent.email || "-"}</strong></div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerCall(parent)}
                        className="btn btn-sm btn-success w-100 fw-semibold d-inline-flex align-items-center justify-content-center gap-1"
                      >
                        <PhoneCall size={14} />
                        <span>Call Parent ({parent.mobileNumber})</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "notices" && (
          <div className="row g-4">
            <div className="col-12 col-lg-5">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">Publish New Notice</h3>
                <form onSubmit={handlePublishNotice}>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Notice Title *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={noticeForm.title}
                      onChange={(e) =>
                        setNoticeForm((p) => ({ ...p, title: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Class / Grade Target
                      </label>
                      <select
                        className="form-select"
                        value={noticeForm.classFilter}
                        onChange={(e) =>
                          setNoticeForm((p) => ({
                            ...p,
                            classFilter: e.target.value,
                          }))
                        }
                      >
                        {CLASS_FILTERS.map((c) => (
                          <option key={c} value={c}>
                            {c === "ALL" ? "All Classes" : c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Category
                      </label>
                      <select
                        className="form-select"
                        value={noticeForm.category}
                        onChange={(e) =>
                          setNoticeForm((p) => ({
                            ...p,
                            category: e.target.value,
                          }))
                        }
                      >
                        <option value="Academic Circular">Academic Circular</option>
                        <option value="Exam & Result">Exam &amp; Result</option>
                        <option value="Event & Sports">Event &amp; Sports</option>
                        <option value="Holiday Notice">Holiday Notice</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Notice Message *
                    </label>
                    <textarea
                      rows="4"
                      className="form-control"
                      value={noticeForm.description}
                      onChange={(e) =>
                        setNoticeForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn harker-btn-gold w-100 py-2 fw-semibold"
                  >
                    {loading ? "Publishing..." : "Publish Notice"}
                  </button>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">Published Notices</h3>
                {notices.length === 0 ? (
                  <p className="text-secondary small mb-0">
                    Koi notice publish nahi hua hai.
                  </p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {notices.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-3 border bg-light d-flex justify-content-between align-items-start gap-2"
                      >
                        <div>
                          <span className="badge bg-success me-2">
                            {n.category}
                          </span>
                          <small className="text-muted">{n.targetAudience}</small>
                          <h4 className="h6 fw-bold text-dark mt-1 mb-1">
                            {n.title}
                          </h4>
                          <p className="small text-secondary mb-0">
                            {n.description}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteNotice(n.id)}
                          className="btn btn-sm btn-outline-danger"
                          aria-label="Delete notice"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "quizzes" && (
          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">
                  Publish Quiz (Class / Grade Wise)
                </h3>
                <form onSubmit={handlePublishQuiz}>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Quiz Title *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={quizForm.title}
                        onChange={(e) =>
                          setQuizForm((p) => ({ ...p, title: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Subject *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={quizForm.subject}
                        onChange={(e) =>
                          setQuizForm((p) => ({ ...p, subject: e.target.value }))
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-4">
                      <label className="form-label small fw-semibold">
                        Class / Grade *
                      </label>
                      <select
                        className="form-select"
                        value={quizForm.className}
                        onChange={(e) =>
                          setQuizForm((p) => ({
                            ...p,
                            className: e.target.value,
                          }))
                        }
                      >
                        <option value="Pre-Primary - Grade 5">Pre-Primary - Grade 5</option>
                        <option value="Grade 6 - 8">Grade 6 - 8</option>
                        <option value="Grade 9 - 12">Grade 9 - 12</option>
                      </select>
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label small fw-semibold">
                        Quiz Date
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. 05 Dec 2026"
                        value={quizForm.quizDate}
                        onChange={(e) =>
                          setQuizForm((p) => ({
                            ...p,
                            quizDate: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label small fw-semibold">
                        Questions
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={quizForm.totalQuestions}
                        onChange={(e) =>
                          setQuizForm((p) => ({
                            ...p,
                            totalQuestions: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn harker-btn-gold w-100 py-2 fw-semibold"
                  >
                    {loading ? "Publishing..." : "Publish Quiz"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === "assignments" && (
          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">
                  Publish Assignment
                </h3>
                <form onSubmit={handlePublishAssignment}>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Title *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={assignmentForm.title}
                        onChange={(e) =>
                          setAssignmentForm((p) => ({
                            ...p,
                            title: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Subject *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={assignmentForm.subject}
                        onChange={(e) =>
                          setAssignmentForm((p) => ({
                            ...p,
                            subject: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Class / Grade
                      </label>
                      <select
                        className="form-select"
                        value={assignmentForm.className}
                        onChange={(e) =>
                          setAssignmentForm((p) => ({
                            ...p,
                            className: e.target.value,
                          }))
                        }
                      >
                        <option value="Pre-Primary - Grade 5">Pre-Primary - Grade 5</option>
                        <option value="Grade 6 - 8">Grade 6 - 8</option>
                        <option value="Grade 9 - 12">Grade 9 - 12</option>
                      </select>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Due Date
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. 07 Dec 2026"
                        value={assignmentForm.dueDate}
                        onChange={(e) =>
                          setAssignmentForm((p) => ({
                            ...p,
                            dueDate: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Description
                    </label>
                    <textarea
                      rows="3"
                      className="form-control"
                      value={assignmentForm.description}
                      onChange={(e) =>
                        setAssignmentForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn harker-btn-gold w-100 py-2 fw-semibold"
                  >
                    {loading ? "Publishing..." : "Publish Assignment"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === "results" && (
          <div className="row g-4">
            <div className="col-12 col-lg-5">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">
                  Publish Student Result
                </h3>
                <form onSubmit={handlePublishResult}>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Registration No. *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={resultForm.registrationNumber}
                        onChange={(e) =>
                          setResultForm((p) => ({
                            ...p,
                            registrationNumber: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Student Name *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={resultForm.studentName}
                        onChange={(e) =>
                          setResultForm((p) => ({
                            ...p,
                            studentName: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Class / Grade *
                      </label>
                      <select
                        className="form-select"
                        value={resultForm.className}
                        onChange={(e) =>
                          setResultForm((p) => ({
                            ...p,
                            className: e.target.value,
                          }))
                        }
                      >
                        <option value="Pre-Primary - Grade 5">Pre-Primary - Grade 5</option>
                        <option value="Grade 6 - 8">Grade 6 - 8</option>
                        <option value="Grade 9 - 12">Grade 9 - 12</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Subject
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={resultForm.subject}
                        onChange={(e) =>
                          setResultForm((p) => ({
                            ...p,
                            subject: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Marks Obtained *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        value={resultForm.marksObtained}
                        onChange={(e) =>
                          setResultForm((p) => ({
                            ...p,
                            marksObtained: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">
                        Max Marks *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        value={resultForm.maxMarks}
                        onChange={(e) =>
                          setResultForm((p) => ({
                            ...p,
                            maxMarks: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn harker-btn-gold w-100 py-2 fw-semibold"
                  >
                    {loading ? "Publishing..." : "Publish Result"}
                  </button>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="harker-3d-card p-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                  <h3 className="h5 fw-bold text-dark mb-0">
                    Published Results
                  </h3>
                  <select
                    className="form-select form-select-sm"
                    style={{ maxWidth: "220px" }}
                    value={resultClassFilter}
                    onChange={(e) => setResultClassFilter(e.target.value)}
                  >
                    {CLASS_FILTERS.map((c) => (
                      <option key={c} value={c}>
                        {c === "ALL" ? "All Classes" : c}
                      </option>
                    ))}
                  </select>
                </div>

                {visibleResults.length === 0 ? (
                  <p className="text-secondary small mb-0">
                    Koi result record nahi mila.
                  </p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-sm table-bordered align-middle small mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Reg. No</th>
                          <th>Student</th>
                          <th>Class</th>
                          <th>Marks</th>
                          <th>% / Grade</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleResults.map((r) => (
                          <tr key={r.id}>
                            <td className="fw-semibold">{r.registrationNumber}</td>
                            <td>{r.studentName}</td>
                            <td>{r.className}</td>
                            <td>
                              {r.marksObtained}/{r.maxMarks}
                            </td>
                            <td>
                              <strong>{r.percentage}%</strong> ({r.grade})
                            </td>
                            <td className="text-end">
                              <button
                                type="button"
                                onClick={() => handleDeleteResult(r.id)}
                                className="btn btn-sm btn-outline-danger py-0 px-2"
                                aria-label="Delete result"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "schedule" && (
          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">
                  Add Class Schedule
                </h3>
                <form onSubmit={handlePublishSchedule}>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Day *
                      </label>
                      <select
                        className="form-select"
                        value={scheduleForm.dayOfWeek}
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            dayOfWeek: e.target.value,
                          }))
                        }
                      >
                        <option value="Monday">Monday</option>
                        <option value="Tuesday">Tuesday</option>
                        <option value="Wednesday">Wednesday</option>
                        <option value="Thursday">Thursday</option>
                        <option value="Friday">Friday</option>
                        <option value="Saturday">Saturday</option>
                      </select>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Time Slot *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={scheduleForm.timeSlot}
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            timeSlot: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Subject *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={scheduleForm.subject}
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            subject: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Class / Grade
                      </label>
                      <select
                        className="form-select"
                        value={scheduleForm.className}
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            className: e.target.value,
                          }))
                        }
                      >
                        <option value="Pre-Primary - Grade 5">Pre-Primary - Grade 5</option>
                        <option value="Grade 6 - 8">Grade 6 - 8</option>
                        <option value="Grade 9 - 12">Grade 9 - 12</option>
                      </select>
                    </div>
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Teacher Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={scheduleForm.teacherName}
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            teacherName: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label small fw-semibold">
                        Room / Lab
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={scheduleForm.roomOrLab}
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            roomOrLab: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn harker-btn-gold w-100 py-2 fw-semibold"
                  >
                    {loading ? "Saving..." : "Save Class Schedule"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboardPage;
