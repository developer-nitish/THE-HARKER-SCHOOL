import React, { useState, useEffect, useRef } from "react";
import { Menu, X, GraduationCap, UserCircle, LogOut } from "lucide-react";

const LOGO_IMAGE_SRC = "/logo.jpeg";

const NAV_LINKS = [
  { name: "Home", href: "/", id: "home", isPage: true },
  { name: "About", href: "/#leadership-messages", id: "leadership-messages" },
  { name: "Curriculum", href: "/#curriculum", id: "curriculum" },
  { name: "Technical", href: "/#technical", id: "technical" },
  { name: "Campus Life", href: "/#campus-life", id: "campus-life" },
  { name: "Contact", href: "/#contact", id: "contact" },
];

function getProfileRoute(role) {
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

const Navbar = ({ currentPath = "/", onNavigate, user = null, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const navRef = useRef(null);

  const profileRoute = user ? getProfileRoute(user.role) : "/login";
  const isOnDashboard =
    currentPath === "/student" ||
    currentPath === "/faculty" ||
    currentPath === "/parent" ||
    currentPath === "/admin";

  useEffect(() => {
    if (currentPath === "/login") {
      setActiveSection("login");
      return;
    }
    if (isOnDashboard) {
      setActiveSection("profile");
      return;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 130;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        if (NAV_LINKS[i].isPage && NAV_LINKS[i].id !== "home") continue;
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPath, isOnDashboard]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleEscKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [menuOpen]);

  const navigate = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleNavClick = (e, link) => {
    setMenuOpen(false);

    if (link.isPage) {
      e.preventDefault();
      setActiveSection(link.id);
      navigate(link.href);
      return;
    }

    if (currentPath === "/login" || isOnDashboard) {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        const targetEl = document.getElementById(link.id);
        if (targetEl) {
          const headerHeight = navRef.current ? navRef.current.offsetHeight : 85;
          const topPos =
            targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: topPos, behavior: "smooth" });
        }
      }, 120);
      return;
    }

    setActiveSection(link.id);
    const targetEl = document.getElementById(link.id);
    if (targetEl) {
      e.preventDefault();
      const headerHeight = navRef.current ? navRef.current.offsetHeight : 85;
      const topPos =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: topPos, behavior: "smooth" });
    }
  };

  const handleProfileClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection("profile");
    navigate(profileRoute);
  };

  const handleLogoutClick = () => {
    setMenuOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header ref={navRef} className="sticky-top">
      <nav
        className={`navbar navbar-expand-lg harker-navbar ${
          isScrolled ? "harker-navbar-scrolled py-2" : "py-2 py-lg-3"
        }`}
        aria-label="Main Navigation"
      >
        <div className="container">
          <a
            href="/"
            className="navbar-brand d-flex align-items-center gap-3 m-0"
            onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          >
            <div
              className="harker-logo-badge d-flex align-items-center justify-content-center flex-shrink-0 overflow-hidden"
              style={{ width: "54px", height: "54px" }}
            >
              {!logoError ? (
                <img
                  src={LOGO_IMAGE_SRC}
                  alt="The Harker School"
                  className="w-100 h-100"
                  style={{ objectFit: "cover" }}
                  onError={() => setLogoError(true)}
                />
              ) : (
                <GraduationCap size={28} color="#ffffff" />
              )}
            </div>
            <div className="harker-brand-title">THE HARKER SCHOOL</div>
          </a>

          <button
            className="navbar-toggler harker-toggler d-lg-none"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-controls="harkerNavbarContent"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div
            className={`collapse navbar-collapse harker-navbar-collapse ${
              menuOpen ? "show" : ""
            }`}
            id="harkerNavbarContent"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
              {NAV_LINKS.map((link) => (
                <li className="nav-item" key={link.id}>
                  <a
                    href={link.href}
                    className={`nav-link harker-nav-link ${
                      activeSection === link.id ? "active" : ""
                    }`}
                    aria-current={
                      activeSection === link.id ? "page" : undefined
                    }
                    onClick={(e) => handleNavClick(e, link)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              {user ? (
                <>
                  <li className="nav-item ms-lg-2 my-1 my-lg-0">
                    <a
                      href={profileRoute}
                      onClick={handleProfileClick}
                      className={`btn btn-sm fw-semibold d-inline-flex align-items-center gap-1 px-3 py-2 ${
                        activeSection === "profile"
                          ? "btn-success text-white"
                          : "btn-outline-success"
                      }`}
                    >
                      <UserCircle size={16} />
                      <span>{user.fullName || "Profile"}</span>
                    </a>
                  </li>
                  {onLogout && (
                    <li className="nav-item ms-lg-1 my-1 my-lg-0">
                      <button
                        type="button"
                        onClick={handleLogoutClick}
                        className="btn btn-sm btn-outline-danger fw-semibold d-inline-flex align-items-center gap-1 px-3 py-2"
                      >
                        <LogOut size={15} />
                        <span>Logout</span>
                      </button>
                    </li>
                  )}
                </>
              ) : (
                <li className="nav-item ms-lg-2 my-1 my-lg-0">
                  <a
                    href="/login"
                    className={`nav-link harker-nav-link ${
                      activeSection === "login" ? "active" : ""
                    }`}
                    aria-current={activeSection === "login" ? "page" : undefined}
                    onClick={(e) =>
                      handleNavClick(e, {
                        name: "Login & signup",
                        href: "/login",
                        id: "login",
                        isPage: true,
                      })
                    }
                  >
                    Login &amp; signup
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;