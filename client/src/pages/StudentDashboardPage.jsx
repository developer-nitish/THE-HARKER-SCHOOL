import React, { useState, useEffect, useCallback } from "react";
import {
  UserCheck,
  Bell,
  FileText,
  Award,
  HelpCircle,
  MessageSquareWarning,
  CalendarClock,
  LogOut,
  RefreshCw,
  Send,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

const INITIAL_COMPLAINT = {
  category: "Academic / Classroom",
  subject: "",
  message: "",
};

const StudentDashboardPage = ({ user, onLogout, onBackHome }) => {
  const [activeTab, setActiveTab] = useState("profile");
  const [dashboard, setDashboard] = useState({
    notices: [],
    assignments: [],
    results: [],
    quizzes: [],
    complaints: [],
    schedules: [],
  });
  const [loading, setLoading] = useState(false);
  const [complaintForm, setComplaintForm] = useState(INITIAL_COMPLAINT);
  const [statusMsg, setStatusMsg] = useState(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const regParam = user?.registrationNumber
        ? `?registrationNumber=${encodeURIComponent(user.registrationNumber)}`
        : "";
      const res = await fetch(`${API_BASE}/api/student/dashboard${regParam}`);
      if (res.ok) {
        const data = await res.json();
        setDashboard({
          notices: data.notices || [],
          assignments: data.assignments || [],
          results: data.results || [],
          quizzes: data.quizzes || [],
          complaints: data.complaints || [],
          schedules: data.schedules || [],
        });
      }
    } catch {
      // ignore offline error
    } finally {
      setLoading(false);
    }
  }, [user?.registrationNumber]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/student/complaints`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationNumber: user?.registrationNumber || "",
          studentName: user?.fullName || "Student",
          className: user?.classOrDepartment || "",
          category: complaintForm.category,
          subject: complaintForm.subject.trim(),
          message: complaintForm.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Complaint submit nahi ho payi.");
      }
      setStatusMsg({
        type: "success",
        text: "Aapki complaint submit ho gayi hai aur database mein record ho gayi hai.",
      });
      setComplaintForm(INITIAL_COMPLAINT);
      loadDashboard();
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err.message,
      });
    }
  };

  const tabs = [
    { id: "profile", label: "Student Profile", icon: UserCheck },
    { id: "notices", label: `Notices (${dashboard.notices.length})`, icon: Bell },
    {
      id: "assignments",
      label: `Assignments (${dashboard.assignments.length})`,
      icon: FileText,
    },
    { id: "results", label: `Results (${dashboard.results.length})`, icon: Award },
    { id: "quizzes", label: `Quizzes (${dashboard.quizzes.length})`, icon: HelpCircle },
    {
      id: "complaints",
      label: `Complain Box (${dashboard.complaints.length})`,
      icon: MessageSquareWarning,
    },
    {
      id: "schedule",
      label: `Class Schedule (${dashboard.schedules.length})`,
      icon: CalendarClock,
    },
  ];

  return (
    <section className="py-5 bg-light border-top min-vh-100">
      <div className="container py-2">
        {/* Top Student Header */}
        <div className="harker-3d-card p-4 mb-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge rounded-pill bg-success text-white px-3 py-2 mb-2">
              STUDENT PORTAL • {user?.role || "STUDENT"}
            </span>
            <h2 className="fw-bold text-dark mb-1">
              Welcome, {user?.fullName || "Student"}
            </h2>
            <p className="small text-secondary mb-0">
              Reg. No: <strong>{user?.registrationNumber || "—"}</strong> • Mobile:{" "}
              <strong>{user?.mobileNumber || "—"}</strong>
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadDashboard}
              className="btn btn-sm btn-outline-success fw-semibold d-inline-flex align-items-center gap-1"
            >
              <RefreshCw size={14} className={loading ? "fa-spin" : ""} />
              <span>Refresh</span>
            </button>
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="btn btn-sm btn-outline-secondary fw-semibold"
              >
                ← Home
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

        {/* Navigation Tabs */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {tabs.map((t) => {
            const IconComp = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setStatusMsg(null);
                }}
                className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-2 px-3 py-2 ${
                  activeTab === t.id
                    ? "btn-success text-white"
                    : "btn-white border text-dark"
                }`}
              >
                <IconComp size={15} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: STUDENT PROFILE */}
        {activeTab === "profile" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Student Profile Details</h3>
            <div className="row g-3 small">
              <div className="col-12 col-md-6">
                <div className="p-3 rounded-3 bg-light border">
                  <div className="text-muted">Full Name</div>
                  <div className="fw-bold text-dark fs-6">
                    {user?.fullName || "—"}
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="p-3 rounded-3 bg-light border">
                  <div className="text-muted">Registration Number (Primary ID)</div>
                  <div className="fw-bold text-dark fs-6">
                    {user?.registrationNumber || "—"}
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="p-3 rounded-3 bg-light border">
                  <div className="text-muted">Mobile Number (Primary ID)</div>
                  <div className="fw-bold text-dark fs-6">
                    {user?.mobileNumber || "—"}
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="p-3 rounded-3 bg-light border">
                  <div className="text-muted">Class / Department</div>
                  <div className="fw-bold text-dark fs-6">
                    {user?.classOrDepartment || "—"}
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="p-3 rounded-3 bg-light border">
                  <div className="text-muted">Email</div>
                  <div className="fw-bold text-dark fs-6">
                    {user?.email || "Not provided"}
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="p-3 rounded-3 bg-light border">
                  <div className="text-muted">Account Role</div>
                  <div className="fw-bold text-success fs-6">
                    {user?.role || "STUDENT"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NOTICES */}
        {activeTab === "notices" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">
              School Notices (Admin &amp; Teacher)
            </h3>
            {dashboard.notices.length === 0 ? (
              <p className="text-secondary small mb-0">
                Abhi koi notice publish nahi hua hai.
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {dashboard.notices.map((n) => (
                  <div key={n.id} className="p-3 rounded-3 border bg-light">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                      <span className="badge bg-success">{n.category}</span>
                      <small className="text-muted">
                        By: {n.publishedBy} • {n.targetAudience}
                      </small>
                    </div>
                    <h4 className="h6 fw-bold text-dark mb-1">{n.title}</h4>
                    <p className="small text-secondary mb-0">{n.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ASSIGNMENTS */}
        {activeTab === "assignments" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Assignments</h3>
            {dashboard.assignments.length === 0 ? (
              <p className="text-secondary small mb-0">
                Abhi koi assignment assign nahi hua hai.
              </p>
            ) : (
              <div className="row g-3">
                {dashboard.assignments.map((a) => (
                  <div key={a.id} className="col-12 col-md-6">
                    <div className="p-3 rounded-3 border bg-light h-100">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="badge bg-warning text-dark">
                          {a.subject}
                        </span>
                        <small className="text-danger fw-semibold">
                          Due: {a.dueDate}
                        </small>
                      </div>
                      <h4 className="h6 fw-bold text-dark mb-1">{a.title}</h4>
                      <p className="small text-secondary mb-2">{a.description}</p>
                      <small className="text-muted">
                        Class: {a.className} • By: {a.assignedBy} • Status:{" "}
                        <strong>{a.status}</strong>
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: RESULTS */}
        {activeTab === "results" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Exam Results</h3>
            {dashboard.results.length === 0 ? (
              <p className="text-secondary small mb-0">
                Abhi koi result publish nahi hua hai.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-sm small align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Exam Term</th>
                      <th>Subject</th>
                      <th>Marks</th>
                      <th>Percentage</th>
                      <th>Grade</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboard.results.map((r) => (
                      <tr key={r.id}>
                        <td>{r.examTerm}</td>
                        <td className="fw-semibold">{r.subject}</td>
                        <td>
                          {r.marksObtained} / {r.maxMarks}
                        </td>
                        <td>
                          <strong>{r.percentage}%</strong>
                        </td>
                        <td>{r.grade}</td>
                        <td>
                          <span
                            className={`badge ${
                              r.status === "PASS" ? "bg-success" : "bg-warning text-dark"
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: QUIZZES */}
        {activeTab === "quizzes" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Quizzes &amp; Assessments</h3>
            {dashboard.quizzes.length === 0 ? (
              <p className="text-secondary small mb-0">
                Abhi koi quiz schedule nahi hua hai.
              </p>
            ) : (
              <div className="row g-3">
                {dashboard.quizzes.map((q) => (
                  <div key={q.id} className="col-12 col-md-6">
                    <div className="p-3 rounded-3 border bg-light">
                      <div className="d-flex justify-content-between mb-1">
                        <span className="badge bg-success">{q.subject}</span>
                        <small className="text-muted">Date: {q.quizDate}</small>
                      </div>
                      <h4 className="h6 fw-bold text-dark mb-1">{q.title}</h4>
                      <small className="text-secondary">
                        Questions: <strong>{q.totalQuestions}</strong> • Status /
                        Score: <strong>{q.scoreOrStatus}</strong>
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: COMPLAIN BOX */}
        {activeTab === "complaints" && (
          <div className="row g-4">
            <div className="col-12 col-lg-5">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">Submit Complaint</h3>
                {statusMsg && (
                  <div
                    className={`alert small ${
                      statusMsg.type === "success"
                        ? "alert-success"
                        : "alert-danger"
                    }`}
                  >
                    {statusMsg.text}
                  </div>
                )}
                <form onSubmit={handleComplaintSubmit}>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Category
                    </label>
                    <select
                      className="form-select"
                      value={complaintForm.category}
                      onChange={(e) =>
                        setComplaintForm((p) => ({
                          ...p,
                          category: e.target.value,
                        }))
                      }
                    >
                      <option value="Academic / Classroom">
                        Academic / Classroom
                      </option>
                      <option value="Lab / Equipment">Lab / Equipment</option>
                      <option value="Transport / Discipline">
                        Transport / Discipline
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Subject *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Short complaint subject"
                      value={complaintForm.subject}
                      onChange={(e) =>
                        setComplaintForm((p) => ({
                          ...p,
                          subject: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Details *
                    </label>
                    <textarea
                      rows="3"
                      className="form-control"
                      placeholder="Describe your issue clearly..."
                      value={complaintForm.message}
                      onChange={(e) =>
                        setComplaintForm((p) => ({
                          ...p,
                          message: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn harker-btn-gold w-100 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <Send size={15} />
                    <span>Submit Complaint</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="harker-3d-card p-4">
                <h3 className="h5 fw-bold text-dark mb-3">
                  Submitted Complaints
                </h3>
                {dashboard.complaints.length === 0 ? (
                  <p className="text-secondary small mb-0">
                    Koi complaint record nahi hai.
                  </p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {dashboard.complaints.map((c) => (
                      <div key={c.id} className="p-3 rounded-3 border bg-light">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="badge bg-secondary">{c.category}</span>
                          <span className="badge bg-warning text-dark">
                            {c.status}
                          </span>
                        </div>
                        <h4 className="h6 fw-bold text-dark mb-1">{c.subject}</h4>
                        <p className="small text-secondary mb-0">{c.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: CLASS SCHEDULE */}
        {activeTab === "schedule" && (
          <div className="harker-3d-card p-4">
            <h3 className="h5 fw-bold text-dark mb-3">Class Schedule</h3>
            {dashboard.schedules.length === 0 ? (
              <p className="text-secondary small mb-0">
                Abhi koi class schedule update nahi hua hai.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-sm small align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Day</th>
                      <th>Time</th>
                      <th>Subject</th>
                      <th>Class</th>
                      <th>Teacher</th>
                      <th>Room / Lab</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboard.schedules.map((s) => (
                      <tr key={s.id}>
                        <td className="fw-semibold">{s.dayOfWeek}</td>
                        <td>{s.timeSlot}</td>
                        <td className="fw-bold text-success">{s.subject}</td>
                        <td>{s.className}</td>
                        <td>{s.teacherName}</td>
                        <td>{s.roomOrLab}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default StudentDashboardPage;