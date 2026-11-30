import React, { useState, useEffect, useCallback } from "react";
import { UserCheck, Bell, Award, LogOut, RefreshCw } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

const ParentDashboardPage = ({ user, onLogout, onBackHome }) => {
  const [notices, setNotices] = useState([]);
  const [results, setResults] = useState([]);

  const loadParentData = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/student/dashboard`);
      if (res.ok) {
        const data = await res.json();
        setNotices(data.notices || []);
        setResults(data.results || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadParentData();
  }, [loadParentData]);

  return (
    <section className="py-5 bg-light border-top min-vh-100">
      <div className="container py-2">
        <div className="harker-3d-card p-4 mb-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge rounded-pill bg-success text-white px-3 py-2 mb-2 d-inline-flex align-items-center gap-1">
              <UserCheck size={14} />
              <span>PARENT PROFILE</span>
            </span>
            <h2 className="fw-bold text-dark mb-1">
              {user?.fullName || "Parent"}
            </h2>
            <p className="small text-secondary mb-0">
              Reg. No: <strong>{user?.registrationNumber}</strong> - Ward/Class:{" "}
              <strong>{user?.classOrDepartment || "-"}</strong> - Mobile:{" "}
              <strong>{user?.mobileNumber}</strong>
            </p>
          </div>
          <div className="d-flex gap-2">
            <button
              type="button"
              onClick={loadParentData}
              className="btn btn-sm btn-outline-success fw-semibold d-inline-flex align-items-center gap-1"
            >
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="btn btn-sm btn-outline-secondary fw-semibold"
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

        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="harker-3d-card p-4">
              <h3 className="h5 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <Bell size={18} className="text-success" />
                <span>Notices for Parents ({notices.length})</span>
              </h3>
              {notices.length === 0 ? (
                <p className="text-secondary small mb-0">Koi notice nahi hai.</p>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {notices.map((n) => (
                    <div key={n.id} className="p-3 rounded-3 border bg-light small">
                      <div className="fw-bold text-dark">{n.title}</div>
                      <div className="text-secondary">{n.description}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="harker-3d-card p-4">
              <h3 className="h5 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <Award size={18} className="text-success" />
                <span>Student Results ({results.length})</span>
              </h3>
              {results.length === 0 ? (
                <p className="text-secondary small mb-0">Koi result nahi hai.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-bordered table-sm small mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Student</th>
                        <th>Subject</th>
                        <th>%</th>
                        <th>Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r) => (
                        <tr key={r.id}>
                          <td>{r.studentName}</td>
                          <td>{r.subject}</td>
                          <td><strong>{r.percentage}%</strong></td>
                          <td>{r.grade}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentDashboardPage;
