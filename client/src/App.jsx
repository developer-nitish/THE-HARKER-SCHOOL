import React, { useState, useEffect } from "react";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import ContactSection from "./pages/ContactSection";
import LoginSignupPage from "./pages/LoginSignupPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import FacultyDashboardPage from "./pages/FacultyDashboardPage";
import ParentDashboardPage from "./pages/ParentDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import Footer from "./components/common/Footer";

const STORAGE_KEY = "ths_auth_user";

function readSavedUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function getDashboardPathByRole(role) {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "FACULTY":
      return "/faculty";
    case "PARENT":
      return "/parent";
    default:
      return "/student";
  }
}

function App() {
  const [user, setUser] = useState(() => readSavedUser());
  const [currentPath, setCurrentPath] = useState(() => {
    const initialPath = window.location.pathname || "/";
    const saved = readSavedUser();
    if (saved && (initialPath === "/" || initialPath === "/login")) {
      return getDashboardPathByRole(saved.role);
    }
    return initialPath;
  });

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname || "/";
      const saved = readSavedUser();
      setUser(saved);
      if (saved && nextPath === "/login") {
        setCurrentPath(getDashboardPathByRole(saved.role));
      } else {
        setCurrentPath(nextPath);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path) => {
    const saved = readSavedUser();
    const targetPath =
      saved && path === "/login" ? getDashboardPathByRole(saved.role) : path;
    window.history.pushState({}, "", targetPath);
    setCurrentPath(targetPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAuthSuccess = (loggedInUser) => {
    if (!loggedInUser) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
    } catch {
      // ignore storage quota errors
    }
    setUser(loggedInUser);
    const dashPath = getDashboardPathByRole(loggedInUser.role);
    window.history.pushState({}, "", dashPath);
    setCurrentPath(dashPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    window.history.pushState({}, "", "/login");
    setCurrentPath("/login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeUser = user || readSavedUser();
  const effectivePath =
    activeUser && currentPath === "/login"
      ? getDashboardPathByRole(activeUser.role)
      : currentPath;

  const isLoginPage = effectivePath === "/login";
  const isStudentPage = effectivePath === "/student";
  const isFacultyPage = effectivePath === "/faculty";
  const isParentPage = effectivePath === "/parent";
  const isAdminPage = effectivePath === "/admin";

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        currentPath={effectivePath}
        onNavigate={navigateTo}
        user={activeUser}
        onLogout={handleLogout}
      />

      <main className="flex-grow-1">
        {isAdminPage ? (
          activeUser?.role === "ADMIN" ? (
            <AdminDashboardPage
              user={activeUser}
              onLogout={handleLogout}
              onBackHome={() => navigateTo("/")}
            />
          ) : (
            <LoginSignupPage
              onAuthSuccess={handleAuthSuccess}
              onBackHome={() => navigateTo("/")}
            />
          )
        ) : isFacultyPage ? (
          activeUser?.role === "FACULTY" ? (
            <FacultyDashboardPage
              user={activeUser}
              onLogout={handleLogout}
              onBackHome={() => navigateTo("/")}
            />
          ) : (
            <LoginSignupPage
              onAuthSuccess={handleAuthSuccess}
              onBackHome={() => navigateTo("/")}
            />
          )
        ) : isParentPage ? (
          activeUser?.role === "PARENT" ? (
            <ParentDashboardPage
              user={activeUser}
              onLogout={handleLogout}
              onBackHome={() => navigateTo("/")}
            />
          ) : (
            <LoginSignupPage
              onAuthSuccess={handleAuthSuccess}
              onBackHome={() => navigateTo("/")}
            />
          )
        ) : isStudentPage ? (
          activeUser ? (
            <StudentDashboardPage
              user={activeUser}
              onLogout={handleLogout}
              onBackHome={() => navigateTo("/")}
            />
          ) : (
            <LoginSignupPage
              onAuthSuccess={handleAuthSuccess}
              onBackHome={() => navigateTo("/")}
            />
          )
        ) : isLoginPage ? (
          <LoginSignupPage
            onAuthSuccess={handleAuthSuccess}
            onBackHome={() => navigateTo("/")}
          />
        ) : (
          <>
            <Home />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
