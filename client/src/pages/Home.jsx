import React from "react";
import {
  ArrowRight,
  BookOpen,
  Globe,
  Coins,
  Bot,
  Rocket,
  Sparkles,
  CheckCircle2,
  FlaskConical,
  Trophy,
  Palette,
  Music,
  Laptop,
  Layers,
  ExternalLink,
} from "lucide-react";

const HERO_SLIDES = [
  {
    id: "slide-global-curriculum",
    badge: "CURRICULUM PILLAR 01 • GLOBAL EXCELLENCE",
    title: "Global Curriculum",
    description:
      "World-class academic framework designed to build strong communication, critical thinking, and international readiness from early grades onward.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80",
    overlayClass: "harker-overlay-emerald",
    points: [
      "International Standards",
      "English Excellence",
      "Holistic Learning",
      "Global Perspective",
    ],
    primaryCta: {
      label: "Explore Global Curriculum",
      href: "/curriculum/global-curriculum",
    },
    secondaryCta: { label: "All Programs", href: "#curriculum" },
  },
  {
    id: "slide-financial-literacy",
    badge: "CURRICULUM PILLAR 02 • FUTURE LIFE SKILLS",
    title: "Financial Literacy",
    description:
      "Practical money wisdom taught early—helping young learners understand saving, smart budgeting, investing, and entrepreneurial thinking.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    overlayClass: "harker-overlay-gold",
    points: [
      "Smart Money Management",
      "Saving & Investing Basics",
      "Entrepreneurship for Kids",
      "Financial Independence",
    ],
    primaryCta: {
      label: "Explore Financial Literacy",
      href: "/curriculum/financial-literacy",
    },
    secondaryCta: { label: "All Programs", href: "#curriculum" },
  },
  {
    id: "slide-ai-robotics",
    badge: "CURRICULUM PILLAR 03 • FUTURE TECH LAB",
    title: "AI & Robotics",
    description:
      "Hands-on robotics engineering, coding, and artificial intelligence projects where students turn creative ideas into working prototypes.",
    image:
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=1600&q=80",
    overlayClass: "harker-overlay-tech",
    points: [
      "Robotics Lab",
      "Coding & AI",
      "Problem Solving",
      "Innovation Projects",
    ],
    primaryCta: {
      label: "Explore AI & Robotics",
      href: "/curriculum/ai-robotics",
    },
    secondaryCta: { label: "All Programs", href: "#curriculum" },
  },
  {
    id: "slide-space-education",
    badge: "CURRICULUM PILLAR 04 • COSMOS & DISCOVERY",
    title: "Space Education",
    description:
      "Inspiring young scientists to look beyond the horizon through astronomy sessions, model rocketry, and real ISRO & NASA mission insights.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    overlayClass: "harker-overlay-navy",
    points: [
      "Astronomy Club",
      "Model Rocketry",
      "Space Missions & Projects",
      "ISRO & NASA Insights",
    ],
    primaryCta: {
      label: "Explore Space Education",
      href: "/curriculum/space-education",
    },
    secondaryCta: { label: "All Programs", href: "#curriculum" },
  },
  {
    id: "slide-holistic-activities",
    badge: "CURRICULUM PILLAR 05 • BEYOND CLASSROOMS",
    title: "Interactive Learning, STEM, Sports & Creative Arts",
    description:
      "Balanced all-round development blending STEM experimentation, digital classrooms, physical sports, visual art, music, and dance.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
    overlayClass: "harker-overlay-emerald",
    points: [
      "Interactive Learning",
      "STEM Activities",
      "Sports & Wellness",
      "Art & Creativity",
      "Music & Dance",
      "Digital Learning",
    ],
    primaryCta: {
      label: "Explore Holistic Activities",
      href: "#curriculum",
    },
    secondaryCta: { label: "Campus Highlights", href: "#campus-life" },
  },
];

const HIGHLIGHTS = [
  {
    icon: <BookOpen size={22} color="#065f46" />,
    tag: "Global Curriculum",
    title: "International Standards",
    desc: "English excellence, holistic learning, and a global perspective designed to build confident communicators.",
  },
  {
    icon: <Bot size={22} color="#b45309" />,
    tag: "AI, Robotics & Space",
    title: "Future-Ready STEM Labs",
    desc: "Robotics lab, coding & AI, model rocketry, astronomy club, and ISRO & NASA mission insights.",
  },
  {
    icon: <Coins size={22} color="#065f46" />,
    tag: "Life & Creative Skills",
    title: "Financial & Holistic Growth",
    desc: "Smart money management, entrepreneurship for kids, sports & wellness, art, music, dance, and digital learning.",
  },
];

const CURRICULUM_MODULES = [
  {
    id: "global-curriculum",
    title: "Global Curriculum",
    badge: "Core Foundation",
    icon: <Globe size={20} color="#065f46" />,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    href: "/curriculum/global-curriculum",
    points: [
      "International Standards",
      "English Excellence",
      "Holistic Learning",
      "Global Perspective",
    ],
  },
  {
    id: "financial-literacy",
    title: "Financial Literacy",
    badge: "Life Skills",
    icon: <Coins size={20} color="#b45309" />,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    href: "/curriculum/financial-literacy",
    points: [
      "Smart Money Management",
      "Saving & Investing Basics",
      "Entrepreneurship for Kids",
      "Financial Independence",
    ],
  },
  {
    id: "ai-robotics",
    title: "AI & Robotics",
    badge: "Technical Lab",
    icon: <Bot size={20} color="#065f46" />,
    image:
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=900&q=80",
    href: "/curriculum/ai-robotics",
    points: [
      "Robotics Lab",
      "Coding & AI",
      "Problem Solving",
      "Innovation Projects",
    ],
  },
  {
    id: "space-education",
    title: "Space Education",
    badge: "Cosmos & Tech",
    icon: <Rocket size={20} color="#b45309" />,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    href: "/curriculum/space-education",
    points: [
      "Astronomy Club",
      "Model Rocketry",
      "Space Missions & Projects",
      "ISRO & NASA Insights",
    ],
  },
];

const CO_CURRICULAR_CARDS = [
  {
    title: "Interactive Learning",
    icon: <Layers size={18} color="#065f46" />,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
    href: "/curriculum/interactive-learning",
    desc: "Activity-driven classrooms with visual clarity and active student participation.",
  },
  {
    title: "STEM Activities",
    icon: <FlaskConical size={18} color="#b45309" />,
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
    href: "/curriculum/stem-activities",
    desc: "Hands-on science experiments, engineering models, and analytical problem solving.",
  },
  {
    title: "Sports & Wellness",
    icon: <Trophy size={18} color="#065f46" />,
    image:
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=600&q=80",
    href: "/curriculum/sports-wellness",
    desc: "Physical fitness, outdoor athletics, yoga, teamwork, and mental well-being.",
  },
  {
    title: "Art & Creativity",
    icon: <Palette size={18} color="#b45309" />,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    href: "/curriculum/art-creativity",
    desc: "Painting, sketching, visual craft, and imaginative creative expression.",
  },
  {
    title: "Music & Dance",
    icon: <Music size={18} color="#065f46" />,
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80",
    href: "/curriculum/music-dance",
    desc: "Vocal & instrumental music, rhythm, dance, and stage confidence.",
  },
  {
    title: "Digital Learning",
    icon: <Laptop size={18} color="#b45309" />,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    href: "/curriculum/digital-learning",
    desc: "Smart digital classrooms, modern educational tools, and safe cyber literacy.",
  },
];

const KEY_METRICS = [
  { value: "4 Pillars", label: "Global, Finance, AI & Space" },
  { value: "STEM + AI", label: "Robotics & Innovation Labs" },
  { value: "100%", label: "Interactive & Digital Learning" },
  { value: "K–12", label: "Holistic Student Growth" },
];

const Home = () => {
  const handleImageFallback = (e) => {
    if (!e.currentTarget.dataset.fallbackApplied) {
      e.currentTarget.dataset.fallbackApplied = "true";
      e.currentTarget.src = "/hero.png";
    }
  };

  return (
    <main id="home">
      {/* 1. Peel-Style Hero Carousel with Curriculum Pillars & Images */}
      <section
        className="harker-hero-section"
        aria-label="Curriculum Highlights Slider"
      >
        <div
          id="harkerHeroCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="5000"
        >
          {/* Slide Indicators */}
          <div className="carousel-indicators mb-4">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                data-bs-target="#harkerHeroCarousel"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}
                aria-current={index === 0 ? "true" : undefined}
                aria-label={`Slide ${index + 1}: ${slide.title}`}
              />
            ))}
          </div>

          {/* Slides */}
          <div className="carousel-inner">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`carousel-item ${idx === 0 ? "active" : ""}`}
              >
                <div className="harker-peel-slide">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="harker-peel-bg"
                    onError={handleImageFallback}
                  />
                  <div className={`harker-slide-overlay ${slide.overlayClass}`} />

                  {/* Decorative Corner Peel Effect */}
                  <div className="harker-peel-corner" aria-hidden="true" />

                  <div className="container position-relative" style={{ zIndex: 3 }}>
                    <div className="row align-items-center g-4 py-5">
                      {/* Left Column: Title, Description & Curriculum Points */}
                      <div className="col-12 col-lg-7">
                        <span className="harker-hero-badge mb-3">
                          <Sparkles size={14} />
                          <span>{slide.badge}</span>
                        </span>

                        <h1 className="harker-hero-title mb-3">
                          {slide.title}
                        </h1>

                        <p className="harker-hero-desc mb-3">
                          {slide.description}
                        </p>

                        {/* Curriculum Topic Pills */}
                        <div className="d-flex flex-wrap gap-2 mb-4">
                          {slide.points.map((pt) => (
                            <span key={pt} className="harker-slide-pill">
                              <CheckCircle2 size={14} className="text-warning" />
                              <span>{pt}</span>
                            </span>
                          ))}
                        </div>

                        <div className="d-flex flex-wrap gap-3">
                          <a
                            href={slide.primaryCta.href}
                            target={
                              slide.primaryCta.href.startsWith("/")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              slide.primaryCta.href.startsWith("/")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="btn harker-btn-gold d-inline-flex align-items-center gap-2"
                          >
                            <span>{slide.primaryCta.label}</span>
                            <ArrowRight size={17} />
                          </a>

                          <a
                            href={slide.secondaryCta.href}
                            className="btn harker-btn-glass d-inline-flex align-items-center gap-2"
                          >
                            <span>{slide.secondaryCta.label}</span>
                          </a>
                        </div>
                      </div>

                      {/* Right Column: 3D Peel Visual Card */}
                      <div className="col-12 col-lg-5 d-none d-lg-block">
                        <div className="harker-peel-preview-card">
                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="harker-peel-preview-img mb-3"
                            onError={handleImageFallback}
                          />
                          <div className="d-flex align-items-center justify-content-between text-white">
                            <div>
                              <div className="fw-bold">{slide.title}</div>
                              <small className="text-warning">
                                The Harker School Curriculum
                              </small>
                            </div>
                            <span className="badge bg-warning text-dark fw-bold">
                              0{idx + 1} / 0{HERO_SLIDES.length}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Previous / Next Controls */}
          <button
            className="carousel-control-prev d-none d-md-flex"
            type="button"
            data-bs-target="#harkerHeroCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous Slide</span>
          </button>

          <button
            className="carousel-control-next d-none d-md-flex"
            type="button"
            data-bs-target="#harkerHeroCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next Slide</span>
          </button>
        </div>
      </section>

      {/* 2. Core Highlights Cards */}
      <section id="academics" className="harker-highlights-wrap pb-5">
        <div className="container">
          <div className="row g-4">
            {HIGHLIGHTS.map((item) => (
              <div className="col-12 col-md-4" key={item.title}>
                <article className="harker-3d-card">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="harker-icon-badge">{item.icon}</div>
                    <span className="badge rounded-pill text-bg-light border text-success fw-semibold">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-secondary small mb-0 lh-base">
                    {item.desc}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Complete Curriculum Showcase (All Clickable -> Opens in New Page) */}
      <section id="curriculum" className="py-5 bg-light border-top border-bottom">
        <div className="container py-2">
          <div className="text-center mb-5">
            <span className="text-uppercase fw-bold small text-warning">
              Future-Ready Syllabus
            </span>
            <h2 className="fw-bold text-dark mt-1 mb-2">
              Complete School Curriculum
            </h2>
            <p
              className="text-secondary mx-auto mb-0"
              style={{ maxWidth: "660px" }}
            >
              Global Curriculum, Financial Literacy, AI &amp; Robotics, Space
              Education, aur holistic co-curricular modules — kisi bhi card par
              click karke details dekhein.
            </p>
          </div>

          {/* 4 Main Curriculum Modules */}
          <div className="row g-4 mb-5">
            {CURRICULUM_MODULES.map((mod) => (
              <div className="col-12 col-md-6 col-xl-3" key={mod.id}>
                <div className="harker-3d-card h-100 d-flex flex-column justify-content-between p-0 overflow-hidden">
                  <div>
                    <a
                      href={mod.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-block"
                    >
                      <img
                        src={mod.image}
                        alt={mod.title}
                        className="w-100"
                        style={{ height: "180px", objectFit: "cover" }}
                        onError={handleImageFallback}
                      />
                    </a>

                    <div className="p-3 pb-0">
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                        <div className="d-flex align-items-center gap-2">
                          <div className="p-2 rounded-3 bg-light border">
                            {mod.icon}
                          </div>
                          <h3 className="h6 fw-bold mb-0 text-dark">
                            {mod.title}
                          </h3>
                        </div>
                        <span className="badge rounded-pill text-bg-light border text-success">
                          {mod.badge}
                        </span>
                      </div>

                      <ul className="list-unstyled d-flex flex-column gap-2 mt-3 mb-3">
                        {mod.points.map((pt) => (
                          <li
                            key={pt}
                            className="d-flex align-items-start gap-2 small text-dark"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-success flex-shrink-0 mt-1"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-3 pb-3">
                    <a
                      href={mod.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-success fw-semibold w-100 d-inline-flex align-items-center justify-content-center gap-1"
                    >
                      <span>Explore {mod.title}</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 6 Co-Curricular & Interactive Modules */}
          <div className="row g-3 g-md-4">
            {CO_CURRICULAR_CARDS.map((card) => (
              <div className="col-12 col-sm-6 col-lg-4" key={card.title}>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none d-block h-100"
                >
                  <div className="harker-3d-card d-flex align-items-center gap-3 p-3">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="rounded-3 border flex-shrink-0"
                      style={{
                        width: "74px",
                        height: "74px",
                        objectFit: "cover",
                      }}
                      onError={handleImageFallback}
                    />
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center justify-content-between gap-1 mb-1">
                        <h4 className="h6 fw-bold text-dark mb-0 d-inline-flex align-items-center gap-1">
                          {card.icon}
                          <span>{card.title}</span>
                        </h4>
                        <ExternalLink size={14} className="text-success" />
                      </div>
                      <p className="small text-secondary mb-0 lh-sm">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. School Snapshot / Key Metrics Strip */}
      <section id="campus-life" className="py-5">
        <div className="container">
          <div className="row g-3 g-md-4">
            {KEY_METRICS.map((metric) => (
              <div className="col-6 col-lg-3" key={metric.label}>
                <div className="harker-stat-box h-100 d-flex flex-column justify-content-center">
                  <div className="display-6 fw-bolder text-success mb-1">
                    {metric.value}
                  </div>
                  <div className="small fw-semibold text-secondary">
                    {metric.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;