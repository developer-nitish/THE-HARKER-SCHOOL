import React from "react";
import {
  Quote,
  Award,
  Sparkles,
  CheckCircle2,
  UserCheck,
} from "lucide-react";

const LEADERSHIP_PROFILES = [
  {
    id: "principal-message",
    role: "Principal's Message",
    designation: "Principal, The Harker School",
    badge: "Academic Excellence & Character",
    poster: "/image_3258db.png",
    fallbackPoster: "/main poster.jpeg",
    headline: "Nurturing Curiosity, Confidence & Strong Values",
    message:
      "Dear Parents and Students, at The Harker School, we believe true education goes far beyond textbooks and examinations. Our mission is to build strong character, sharpen analytical thinking, and inspire every child to dream boldly and achieve higher in a safe, supportive environment.",
    highlights: [
      "Student-centric learning with personal mentorship",
      "Modern AR/VR smart rooms, AI & Robotics labs",
      "Equal emphasis on discipline, ethics & creativity",
    ],
    signature: "With warm regards, Principal — The Harker School",
  },
  {
    id: "director-message",
    role: "Director's Message",
    designation: "Director, The Harker School",
    badge: "Uprising Vision • Future-Ready Campus",
    poster: "/main poster.jpeg",
    fallbackPoster: "/hero.png",
    headline: "Bringing Global Standards & Innovation to Our Campus",
    message:
      "Our uprising vision for The Harker School is to empower young learners with world-class academics, technical innovation, financial literacy, and space education—ensuring every student from Khizersarai and nearby regions rises with the confidence to lead tomorrow.",
    highlights: [
      "International curriculum paired with STEM & coding",
      "Holistic development across sports, arts & wellness",
      "Strong school–parent partnership for lifelong success",
    ],
    signature: "With best wishes, Director — The Harker School",
  },
];

const ContactSection = () => {
  const handleImageFallback = (e, fallbackSrc) => {
    if (!e.currentTarget.dataset.fallbackApplied) {
      e.currentTarget.dataset.fallbackApplied = "true";
      e.currentTarget.src = fallbackSrc || "/main poster.jpeg";
    }
  };

  return (
    <section
      id="leadership-messages"
      className="py-5 bg-white border-top"
      aria-label="Principal and Director Messages"
    >
      <div className="container py-2">
        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="badge rounded-pill text-bg-light border text-success fw-bold px-3 py-2 mb-2 d-inline-flex align-items-center gap-1">
            <Sparkles size={14} className="text-warning" />
            <span>LEADERSHIP &amp; SCHOOL VISION</span>
          </span>
          <h2 className="fw-bold text-dark mt-1 mb-2">
            Principal&apos;s &amp; Director&apos;s Message
          </h2>
          <p
            className="text-secondary mx-auto mb-0"
            style={{ maxWidth: "650px" }}
          >
            Shiksha, sanskar, aur modern technology ke sangam se har vidyarthi
            ke ujjwal bhavishya ke nirman ka hamara sankalp.
          </p>
        </div>

        {/* Principal & Director Message Cards */}
        <div className="row g-4">
          {LEADERSHIP_PROFILES.map((leader) => (
            <div className="col-12 col-lg-6" key={leader.id}>
              <article className="harker-3d-card h-100 d-flex flex-column justify-content-between p-4">
                <div>
                  {/* Top Badges */}
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                    <span className="badge rounded-pill bg-success text-white px-3 py-2 d-inline-flex align-items-center gap-1">
                      <UserCheck size={14} />
                      <span>{leader.role}</span>
                    </span>
                    <span className="badge rounded-pill text-bg-light border text-dark fw-semibold">
                      {leader.badge}
                    </span>
                  </div>

                  {/* Poster + Quote Split */}
                  <div className="row g-3 align-items-center mb-3">
                    <div className="col-12 col-sm-5">
                      <div className="rounded-4 overflow-hidden border shadow-sm">
                        <img
                          src={leader.poster}
                          alt={leader.role}
                          className="w-100"
                          style={{ height: "195px", objectFit: "cover" }}
                          onError={(e) =>
                            handleImageFallback(e, leader.fallbackPoster)
                          }
                        />
                      </div>
                    </div>

                    <div className="col-12 col-sm-7">
                      <h3 className="h5 fw-bold text-dark mb-2">
                        {leader.headline}
                      </h3>
                      <div className="d-flex align-items-start gap-2">
                        <Quote
                          size={20}
                          className="text-warning flex-shrink-0 mt-1"
                        />
                        <p className="small text-secondary fst-italic mb-0 lh-base">
                          {leader.message}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Vision Points */}
                  <div className="bg-light rounded-3 p-3 border mb-3">
                    <ul className="list-unstyled d-flex flex-column gap-2 small text-dark mb-0">
                      {leader.highlights.map((item) => (
                        <li
                          key={item}
                          className="d-flex align-items-start gap-2"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-success flex-shrink-0 mt-1"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Signature Footer */}
                <div className="pt-2 border-top d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <span className="small fw-bold text-success">
                    {leader.signature}
                  </span>
                  <Award size={18} className="text-warning" />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;