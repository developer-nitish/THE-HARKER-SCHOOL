import React, { useState } from "react";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldAlert,
  FileWarning,
  ExternalLink,
  CheckCircle2,
  X,
  Send,
  BookOpen,
} from "lucide-react";

const CAMPUS_ADDRESS =
  "KHIZERSARAI (GAYA JI), NEAR-KENI MORE, PIN CODE -824233";
const CAMPUS_PHONE = "7544044176";
const MAP_QUERY = encodeURIComponent(
  "Khizersarai, Near Keni More, Gaya, Bihar 824233"
);

const CURRICULUM_PILLARS = [
  {
    title: "Global Curriculum",
    items: [
      "International Standards",
      "English Excellence",
      "Holistic Learning",
      "Global Perspective",
    ],
  },
  {
    title: "Financial Literacy",
    items: [
      "Smart Money Management",
      "Saving & Investing Basics",
      "Entrepreneurship for Kids",
      "Financial Independence",
    ],
  },
  {
    title: "AI & Robotics",
    items: [
      "Robotics Lab",
      "Coding & AI",
      "Problem Solving",
      "Innovation Projects",
    ],
  },
  {
    title: "Space Education",
    items: [
      "Astronomy Club",
      "Model Rocketry",
      "Space Missions & Projects",
      "ISRO & NASA Insights",
    ],
  },
];

const CO_CURRICULAR_TAGS = [
  "Interactive Learning",
  "STEM Activities",
  "Sports & Wellness",
  "Art & Creativity",
  "Music & Dance",
  "Digital Learning",
];

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics (K–12)", href: "#academics" },
  { label: "Junior & Senior Wings", href: "#wings" },
  { label: "Admissions", href: "#admissions" },
  { label: "Campus Life", href: "#campus-life" },
];

const POLICY_LINKS = [
  { label: "Code of Conduct & Discipline", href: "#conduct" },
  { label: "Child Safety & POCSO Policy", href: "#safety" },
  { label: "Anti-Ragging & Bullying Charter", href: "#anti-bullying" },
  { label: "Privacy & Data Policy", href: "#privacy" },
  { label: "Fee & Refund Guidelines", href: "#fees" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597149745221",
    brandColor: "#1877F2",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/theharkerschool/",
    brandColor: "#E4405F",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCfx_rBJlAHjU4GtUl-f_MIg",
    brandColor: "#FF0000",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  // {
  //   name: "LinkedIn",
  //   href: "https://linkedin.com",
  //   brandColor: "#0A66C2",
  //   icon: (
  //     <svg
  //       width="18"
  //       height="18"
  //       viewBox="0 0 24 24"
  //       fill="currentColor"
  //       aria-hidden="true"
  //     >
  //       <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: "X (Twitter)",
  //   href: "https://x.com",
  //   brandColor: "#000000",
  //   icon: (
  //     <svg
  //       width="17"
  //       height="17"
  //       viewBox="0 0 24 24"
  //       fill="currentColor"
  //       aria-hidden="true"
  //     >
  //       <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  //     </svg>
  //   ),
  // },
  {
    name: "WhatsApp Helpdesk",
   href: "https://wa.me/917544044176",
    brandColor: "#25D366",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.45 0 .09 5.36.09 11.95c0 2.1.55 4.15 1.6 5.96L0 24l6.25-1.64a11.92 11.92 0 0 0 5.79 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.48-8.41zM12.05 21.82h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.83 9.83 0 0 1-1.51-5.26c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.81 9.81 0 0 1 2.89 6.98c0 5.45-4.43 9.86-9.88 9.86zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
      </svg>
    ),
  },
];

const INITIAL_COMPLAINT = {
  fullName: "",
  role: "Parent / Guardian",
  wing: "Junior Wing (K–5)",
  category: "Academic / Teaching",
  contactInfo: "",
  description: "",
  anonymous: false,
};

const Footer = () => {
  const [showComplaintModal, setShowComplaintModal] = useState(false);
  const [complaintForm, setComplaintForm] = useState(INITIAL_COMPLAINT);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    setComplaintForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    const ticketId = `THS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      id: ticketId,
      category: complaintForm.category,
      wing: complaintForm.wing,
      submittedAt: new Date().toLocaleString(),
    });
    setComplaintForm(INITIAL_COMPLAINT);
  };

  const openModal = () => {
    setSubmittedTicket(null);
    setShowComplaintModal(true);
  };

  const closeModal = () => {
    setShowComplaintModal(false);
  };

  return (
    <>
      <footer id="contact" className="harker-footer pt-5">
        <div className="container pb-4">
          {/* Curriculum Block Inside Footer */}
          <div
            id="curriculum"
            className="rounded-4 p-4 mb-5"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <div className="d-flex align-items-center gap-2">
                <BookOpen size={20} className="text-warning flex-shrink-0" />
                <h3 className="h5 fw-bold text-white mb-0">
                  Curriculum Highlights
                </h3>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {CO_CURRICULAR_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="badge rounded-pill px-3 py-2 fw-normal"
                    style={{
                      background: "rgba(217, 119, 6, 0.16)",
                      border: "1px solid rgba(251, 191, 36, 0.35)",
                      color: "#fde68a",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="row g-3 g-lg-4">
              {CURRICULUM_PILLARS.map((pillar) => (
                <div className="col-12 col-sm-6 col-xl-3" key={pillar.title}>
                  <div
                    className="h-100 rounded-3 p-3"
                    style={{
                      background: "rgba(0, 0, 0, 0.22)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <h4 className="h6 fw-bold text-warning mb-2">
                      {pillar.title}
                    </h4>
                    <ul className="list-unstyled d-flex flex-column gap-1 small mb-0 text-light opacity-75">
                      {pillar.items.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Footer Columns */}
          <div className="row g-4 g-lg-5">
            {/* Column 1: School Brand, About, Address, Phone & Social Media */}
            <div className="col-12 col-lg-4">
              <a
                href="#home"
                className="d-inline-flex align-items-center gap-3 text-decoration-none mb-3"
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                  style={{
                    width: "46px",
                    height: "46px",
                    background:
                      "linear-gradient(135deg, #059669 0%, #047857 100%)",
                  }}
                >
                  <GraduationCap size={25} color="#ffffff" />
                </div>
                <div>
                  <div className="fw-bold text-white fs-5 lh-1">
                    THE HARKER SCHOOL
                  </div>
                  <small className="text-warning fw-semibold">
                    EXCELLENCE IN K–12 EDUCATION
                  </small>
                </div>
              </a>

              <p className="small text-light opacity-75 lh-base mb-3">
                Committed to nurturing critical thinkers, compassionate leaders,
                and lifelong learners across junior and senior wings with safe,
                modern campus facilities.
              </p>

              <ul className="list-unstyled d-flex flex-column gap-2 small mb-4">
                <li className="d-flex align-items-start gap-2">
                  <MapPin
                    size={16}
                    className="text-warning flex-shrink-0 mt-1"
                  />
                  <span>{CAMPUS_ADDRESS}</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <Phone size={16} className="text-warning flex-shrink-0" />
                  <a href={`tel:${CAMPUS_PHONE}`} className="harker-footer-link">
                    {CAMPUS_PHONE}
                  </a>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <Mail size={16} className="text-warning flex-shrink-0" />
                  <a
                    href="mailto:schooltheharker@gmail.com"
                    className="harker-footer-link"
                  >
                    schooltheharker@gmail.com
                  </a>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <Clock size={16} className="text-warning flex-shrink-0" />
                  <span>Mon – Sat: 8:00 AM – 4:30 PM</span>
                </li>
              </ul>

              <div>
                <div className="small fw-semibold text-white mb-2">
                  Connect With Us on Social Media
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="harker-social-btn"
                      style={{ "--brand-color": item.brandColor }}
                      aria-label={item.name}
                      title={item.name}
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links, Governance & Complaints Box */}
            <div className="col-12 col-sm-6 col-lg-4">
              <div className="row g-3">
                <div className="col-6">
                  <h4 className="harker-footer-heading">Quick Links</h4>
                  <ul className="list-unstyled d-flex flex-column gap-2">
                    {QUICK_LINKS.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="harker-footer-link">
                          <span>›</span>
                          <span>{link.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-6">
                  <h4 className="harker-footer-heading">Governance</h4>
                  <ul className="list-unstyled d-flex flex-column gap-2">
                    {POLICY_LINKS.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="harker-footer-link">
                          <span>›</span>
                          <span>{link.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="harker-complaint-card mt-4">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <ShieldAlert
                    size={20}
                    className="text-warning flex-shrink-0"
                  />
                  <h5 className="h6 fw-bold text-white mb-0">
                    Grievance &amp; Complaints Desk
                  </h5>
                </div>
                <p className="small text-light opacity-75 mb-3">
                  Parents, students, ya staff kisi bhi academic, transport, safety,
                  ya facility complaint ko confidentially report kar sakte hain.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={openModal}
                    className="btn btn-sm harker-btn-gold d-inline-flex align-items-center gap-2"
                  >
                    <FileWarning size={15} />
                    <span>File a Complaint</span>
                  </button>
                  <a
                    href="mailto:grievance@theharkerschool.in"
                    className="btn btn-sm btn-outline-light d-inline-flex align-items-center gap-1"
                  >
                    <span>Grievance Email</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 3: Google Map Location */}
            <div className="col-12 col-sm-6 col-lg-4">
              <h4 className="harker-footer-heading">Campus Location Map</h4>
              <div className="harker-map-frame-wrap mb-3">
                <iframe
                  title="The Harker School Khizersarai Campus Map"
                  src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                  width="100%"
                  height="225"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 small">
                <span className="text-light opacity-75">
                  Near Keni More, Khizersarai (824233)
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="harker-footer-link fw-semibold"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit Strip */}
        <div className="harker-footer-bottom py-3">
          <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start">
            <div>@reserved by harker school</div>
            <div>developed by nitish kumar</div>
          </div>
        </div>
      </footer>

      {/* Complaints / Grievance Modal */}
      {showComplaintModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          aria-labelledby="complaintModalTitle"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.65)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div
                className="modal-header text-white px-4 py-3"
                style={{
                  background:
                    "linear-gradient(90deg, #064e3b 0%, #065f46 100%)",
                }}
              >
                <div className="d-flex align-items-center gap-2">
                  <ShieldAlert size={20} className="text-warning" />
                  <h5
                    className="modal-title fw-bold mb-0"
                    id="complaintModalTitle"
                  >
                    School Grievance &amp; Complaint Portal
                  </h5>
                </div>
                <button
                  type="button"
                  className="btn btn-sm text-white border-0 p-1"
                  onClick={closeModal}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="modal-body p-4">
                {submittedTicket ? (
                  <div className="text-center py-4">
                    <CheckCircle2 size={48} className="text-success mb-3" />
                    <h4 className="fw-bold text-dark">
                      Complaint Registered Successfully
                    </h4>
                    <p className="text-secondary small mb-3">
                      Aapki shikayat hamari Grievance Committee ko bhej di gayi
                      hai. Future tracking ke liye apni Ticket ID note kar lein:
                    </p>
                    <div className="alert alert-success d-inline-block px-4 py-2 fw-bold">
                      Ticket ID: {submittedTicket.id}
                    </div>
                    <p className="small text-muted mt-2 mb-4">
                      Category: <strong>{submittedTicket.category}</strong> •
                      Wing: <strong>{submittedTicket.wing}</strong>
                    </p>
                    <div className="d-flex justify-content-center gap-2">
                      <button
                        type="button"
                        className="btn btn-success fw-semibold"
                        onClick={() => setSubmittedTicket(null)}
                      >
                        Submit Another
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={closeModal}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleComplaintSubmit}>
                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label small fw-semibold">
                          Your Name {!complaintForm.anonymous && "*"}
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          className="form-control"
                          placeholder="Enter full name"
                          value={complaintForm.fullName}
                          onChange={handleFieldChange}
                          required={!complaintForm.anonymous}
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label small fw-semibold">
                          Role *
                        </label>
                        <select
                          name="role"
                          className="form-select"
                          value={complaintForm.role}
                          onChange={handleFieldChange}
                        >
                          <option value="Parent / Guardian">
                            Parent / Guardian
                          </option>
                          <option value="Student">Student</option>
                          <option value="Faculty / Staff">Faculty / Staff</option>
                          <option value="Visitor / Vendor">
                            Visitor / Vendor
                          </option>
                        </select>
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label small fw-semibold">
                          School Wing *
                        </label>
                        <select
                          name="wing"
                          className="form-select"
                          value={complaintForm.wing}
                          onChange={handleFieldChange}
                        >
                          <option value="Junior Wing (K–5)">
                            Junior Wing (K–5)
                          </option>
                          <option value="Middle School (6–8)">
                            Middle School (6–8)
                          </option>
                          <option value="Senior Wing (9–12)">
                            Senior Wing (9–12)
                          </option>
                          <option value="Campus / Administration">
                            Campus / Administration
                          </option>
                        </select>
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label small fw-semibold">
                          Complaint Category *
                        </label>
                        <select
                          name="category"
                          className="form-select"
                          value={complaintForm.category}
                          onChange={handleFieldChange}
                        >
                          <option value="Academic / Teaching">
                            Academic / Teaching
                          </option>
                          <option value="School Bus & Transport">
                            School Bus &amp; Transport
                          </option>
                          <option value="Safety, Security & Bullying">
                            Safety, Security &amp; Bullying
                          </option>
                          <option value="Cafeteria & Hygiene">
                            Cafeteria &amp; Hygiene
                          </option>
                          <option value="Fee & Billing Support">
                            Fee &amp; Billing Support
                          </option>
                          <option value="Infrastructure & Labs">
                            Infrastructure &amp; Labs
                          </option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold">
                          Phone or Email for Update{" "}
                          {!complaintForm.anonymous && "*"}
                        </label>
                        <input
                          type="text"
                          name="contactInfo"
                          className="form-control"
                          placeholder={`e.g. parent@example.com or ${CAMPUS_PHONE}`}
                          value={complaintForm.contactInfo}
                          onChange={handleFieldChange}
                          required={!complaintForm.anonymous}
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold">
                          Complaint Details *
                        </label>
                        <textarea
                          name="description"
                          rows="4"
                          className="form-control"
                          placeholder="Please describe the issue, date/time, or location clearly..."
                          value={complaintForm.description}
                          onChange={handleFieldChange}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <div className="form-check">
                          <input
                            id="anonymousCheck"
                            type="checkbox"
                            name="anonymous"
                            className="form-check-input"
                            checked={complaintForm.anonymous}
                            onChange={handleFieldChange}
                          />
                          <label
                            htmlFor="anonymousCheck"
                            className="form-check-label small text-secondary"
                          >
                            Submit anonymously (keep my identity hidden)
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={closeModal}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn harker-btn-gold d-inline-flex align-items-center gap-2"
                      >
                        <Send size={15} />
                        <span>Submit Complaint</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;