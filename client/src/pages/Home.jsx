import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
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
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
  X,
  GraduationCap,
  ShieldCheck,
  Compass,
  Award,
  Pause,
  Play,
} from "lucide-react";

const SCHOOL_INFO = {
  name: "The Harker School",
  tagline: "Nurturing Young Minds, Building a Better Tomorrow",
  location: "Near Keni More, Khizersarai, Gaya Ji, Bihar",
  phoneDisplay: "+91 75440 44176",
  phoneRaw: "917544044176",
  email: "schooltheharker@gmail.com",
  inaugurationDate: "25 December 2026",
  sessionLabel: "2026–27 Admissions Open",
  sidePopupStorageKey: "harker_25dec_side_notice_dismissed_v1",
};

const HERO_SLIDES = [
  {
    id: "slide-global-curriculum",
    badge: "CURRICULUM PILLAR 01 • GLOBAL EXCELLENCE",
    title: "Global Curriculum",
    seoSubtitle:
      "International Academic Standards & Strong English Foundation in Khizersarai, Gaya Ji",
    description:
      "A structured, world-class academic framework designed to build confident English communication, analytical thinking, and international readiness from early grades onward.",
    image: "/slide1.png",
    imageFit: "contain",
    cardTitle: "Campus Inauguration & 2026–27 Admissions",
    cardCaption: "25 December 2026 • Near Keni More, Khizersarai, Gaya Ji",
    heroBg: "linear-gradient(135deg, #042420 0%, #09453c 55%, #0d3242 100%)",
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
    seoSubtitle: "Smart Money Habits, Saving Basics & Young Entrepreneurship",
    description:
      "Practical financial wisdom taught early—helping young learners understand saving, smart budgeting, responsible choices, and entrepreneurial thinking for real life.",
    image:
      "slide0.png",
    imageFit: "cover",
    cardTitle: "Financial Literacy & Young Entrepreneurs",
    cardCaption: "Practical Money & Life Skills from Early Schooling",
    heroBg: "linear-gradient(135deg, #241706 0%, #422909 55%, #112b27 100%)",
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
    seoSubtitle: "Hands-On Robotics Engineering, Coding & Artificial Intelligence",
    description:
      "Interactive robotics labs, coding fundamentals, and artificial intelligence projects where students turn creative ideas into working prototypes.",
    image:
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=1600&q=80",
    imageFit: "cover",
    cardTitle: "AI, Coding & Robotics Innovation Studio",
    cardCaption: "Hands-On Prototyping & Computational Thinking",
    heroBg: "linear-gradient(135deg, #061b29 0%, #0b344a 55%, #072b27 100%)",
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
    seoSubtitle: "Astronomy Club, Model Rocketry & Space Science Insights",
    description:
      "Inspiring young scientists to explore beyond the horizon through astronomy sessions, model rocketry, space mission studies, and ISRO & NASA insights.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    imageFit: "cover",
    cardTitle: "Space Science & Model Rocketry Club",
    cardCaption: "Astronomy, Aerospace Curiosity & Scientific Inquiry",
    heroBg: "linear-gradient(135deg, #081126 0%, #11234a 55%, #072926 100%)",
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
    seoSubtitle: "Balanced Academic, Sports, Digital & Co-Curricular Growth",
    description:
      "Balanced all-round development combining STEM experimentation, digital classrooms, physical sports, visual art, music, and dance in a safe campus.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
    imageFit: "cover",
    cardTitle: "Holistic Campus & Co-Curricular Excellence",
    cardCaption: "Academics, Sports, Arts, Music & Smart Classrooms",
    heroBg: "linear-gradient(135deg, #052620 0%, #0b453a 55%, #192e24 100%)",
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
    desc: "English excellence, structured concept mastery, and a global perspective designed to build confident communicators from early grades.",
  },
  {
    icon: <Bot size={22} color="#b45309" />,
    tag: "AI, Robotics & Space",
    title: "Future-Ready STEM Labs",
    desc: "Robotics lab, coding & AI, model rocketry, astronomy club, and ISRO & NASA mission insights for experiential learning.",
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

const SEO_ARTICLES = [
  {
    icon: <GraduationCap size={20} color="#065f46" />,
    title: "Modern Schooling in Khizersarai, Gaya Ji",
    text: "The Harker School offers a structured academic environment in Khizersarai, Gaya Ji, Bihar, focused on strong English communication, concept clarity, and disciplined study habits.",
  },
  {
    icon: <Compass size={20} color="#b45309" />,
    title: "STEM, AI, Robotics & Space Exploration",
    text: "Through practical STEM activities, coding, robotics, and space & astronomy sessions, students develop analytical reasoning and real-world innovation skills from an early age.",
  },
  {
    icon: <ShieldCheck size={20} color="#065f46" />,
    title: "25 December 2026 Inauguration & 2026–27 Admissions",
    text: "Our campus inauguration takes place on 25 December 2026, with admissions open for the 2026–27 academic session. Parents can reach out directly via WhatsApp or phone for admission guidance.",
  },
  {
    icon: <Award size={20} color="#b45309" />,
    title: "Financial Literacy, Sports, Music & Creative Arts",
    text: "Beyond core subjects, learners build financial awareness, teamwork through sports, and self-expression through art, music, dance, and interactive digital classrooms.",
  },
];

const buildWhatsAppUrl = (message) => {
  const defaultMsg =
    "Hello The Harker School! I would like details about the 25 December 2026 Campus Inauguration and 2026–27 Admissions.";
  return `https://wa.me/${SCHOOL_INFO.phoneRaw}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
};

const Home = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [showSidePopup, setShowSidePopup] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(SCHOOL_INFO.sidePopupStorageKey);
      if (!dismissed) {
        const timer = setTimeout(() => {
          setShowSidePopup(true);
        }, 700);
        return () => clearTimeout(timer);
      }
    } catch {
      setShowSidePopup(true);
    }
  }, []);

  useEffect(() => {
    if (!autoPlay || hoverPaused) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay, hoverPaused]);

  const handleCloseSidePopup = () => {
    if (dontShowAgain) {
      try {
        localStorage.setItem(SCHOOL_INFO.sidePopupStorageKey, "true");
      } catch {
        // Ignore storage errors in restricted modes
      }
    }
    setShowSidePopup(false);
  };

  const handleImageFallback = (e) => {
    if (!e.currentTarget.dataset.fallbackApplied) {
      e.currentTarget.dataset.fallbackApplied = "true";
      e.currentTarget.src = "/hero.png";
    }
  };

  const goToSlide = (index) => {
    const total = HERO_SLIDES.length;
    setActiveSlideIndex(((index % total) + total) % total);
  };

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <main id="home" style={{ position: "relative" }}>
      {/* Top Announcement Bar */}
      <div
        style={{
          backgroundColor: "#042420",
          color: "#ecfdf5",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div className="container py-2 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="badge bg-warning text-dark fw-bold">
              {SCHOOL_INFO.inaugurationDate}
            </span>
            <span>
              Campus Inauguration &amp; {SCHOOL_INFO.sessionLabel} —{" "}
              {SCHOOL_INFO.location}
            </span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              onClick={() => setShowSidePopup(true)}
              className="btn btn-link btn-sm text-warning p-0 text-decoration-none fw-semibold"
            >
              Side Notice
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-warning text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* 1. Single Auto-Sliding Hero Section with Low-Opacity Background Image */}
      <section
        aria-label="Curriculum Highlights Slider"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        style={{
          background: currentSlide.heroBg,
          color: "#ffffff",
          transition: "background 0.5s ease",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Low-Opacity Background Slide Image */}
        <img
          key={`bg-${currentSlide.image}`}
          src={currentSlide.image}
          alt=""
          aria-hidden="true"
          onError={handleImageFallback}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.14,
            filter: "blur(2px) saturate(1.1)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Readability Gradient Scrim Over Background Image */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(3, 20, 18, 0.82) 0%, rgba(3, 20, 18, 0.62) 55%, rgba(3, 20, 18, 0.75) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        <div className="container py-5" style={{ position: "relative", zIndex: 2 }}>
          <div className="row align-items-center g-4 g-lg-5 py-2 py-lg-3">
            {/* Left Column: Slide Content & Controls */}
            <div className="col-12 col-lg-7">
              <div
                className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 mb-3 small fw-semibold"
                style={{
                  backgroundColor: "rgba(255,255,255,0.14)",
                  color: "#fde68a",
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              >
                <Sparkles size={14} color="#fbbf24" />
                <span>{currentSlide.badge}</span>
              </div>

              <h1
                className="fw-bold mb-2"
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(2rem, 4vw, 3.1rem)",
                  textShadow: "0 2px 12px rgba(0, 0, 0, 0.45)",
                }}
              >
                {currentSlide.title}
              </h1>

              <p className="fw-semibold small mb-3" style={{ color: "#fcd34d" }}>
                {currentSlide.seoSubtitle}
              </p>

              <p
                className="mb-4"
                style={{
                  color: "#f8fafc",
                  fontSize: "1.05rem",
                  maxWidth: "620px",
                  lineHeight: 1.6,
                  textShadow: "0 1px 8px rgba(0, 0, 0, 0.35)",
                }}
              >
                {currentSlide.description}
              </p>

              {/* Feature Pills */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                {currentSlide.points.map((pt) => (
                  <span
                    key={pt}
                    className="d-inline-flex align-items-center gap-1.5 rounded-pill px-3 py-1.5 small fw-medium"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.42)",
                      color: "#ffffff",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                    }}
                  >
                    <CheckCircle2 size={14} color="#fbbf24" />
                    <span>{pt}</span>
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <a
                  href={currentSlide.primaryCta.href}
                  target={
                    currentSlide.primaryCta.href.startsWith("/")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    currentSlide.primaryCta.href.startsWith("/")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="btn btn-warning text-dark fw-bold px-4 py-2.5 d-inline-flex align-items-center gap-2 shadow"
                >
                  <span>{currentSlide.primaryCta.label}</span>
                  <ArrowRight size={17} />
                </a>

                <a
                  href={currentSlide.secondaryCta.href}
                  className="btn btn-outline-light fw-semibold px-4 py-2.5"
                >
                  {currentSlide.secondaryCta.label}
                </a>

                <a
                  href={buildWhatsAppUrl(
                    `Hello The Harker School! I want to know more about ${currentSlide.title} and 2026–27 Admissions.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success fw-semibold px-3.5 py-2.5 d-inline-flex align-items-center gap-2"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Auto-Slide Controls & Dots */}
              <div
                className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-3"
                style={{ borderTop: "1px solid rgba(255,255,255,0.18)" }}
              >
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlideIndex - 1)}
                    aria-label="Previous slide"
                    className="btn btn-sm btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{ width: "36px", height: "36px" }}
                  >
                    <ArrowLeft size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlideIndex + 1)}
                    aria-label="Next slide"
                    className="btn btn-sm btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{ width: "36px", height: "36px" }}
                  >
                    <ArrowRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoPlay((prev) => !prev)}
                    aria-label={autoPlay ? "Pause auto-slide" : "Play auto-slide"}
                    className="btn btn-sm btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{ width: "36px", height: "36px" }}
                    title={
                      autoPlay
                        ? "Auto-slide ON (Click to pause)"
                        : "Auto-slide PAUSED (Click to play)"
                    }
                  >
                    {autoPlay ? <Pause size={15} /> : <Play size={15} />}
                  </button>

                  <div className="d-flex align-items-center gap-2 ms-2">
                    {HERO_SLIDES.map((s, idx) => {
                      const isActive = idx === activeSlideIndex;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          aria-label={`Select slide ${idx + 1}: ${s.title}`}
                          className="border-0 p-0 rounded-pill"
                          style={{
                            width: isActive ? "28px" : "10px",
                            height: "10px",
                            backgroundColor: isActive
                              ? "#fbbf24"
                              : "rgba(255,255,255,0.35)",
                            transition: "all 0.25s ease",
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="small" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {autoPlay && !hoverPaused ? "Auto-sliding" : "Paused"} •{" "}
                  <strong>0{activeSlideIndex + 1}</strong> /{" "}
                  <strong>0{HERO_SLIDES.length}</strong>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Slide Image Frame */}
            <div className="col-12 col-lg-5">
              <div
                className="rounded-4 p-3 shadow-lg"
                style={{
                  backgroundColor: "rgba(10, 25, 23, 0.72)",
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              >
                <div
                  className="rounded-3 overflow-hidden d-flex align-items-center justify-content-center"
                  style={{
                    aspectRatio: "16 / 10",
                    backgroundColor: "#041614",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <img
                    key={currentSlide.image}
                    src={currentSlide.image}
                    alt={`${currentSlide.title} — ${SCHOOL_INFO.name}`}
                    onError={handleImageFallback}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: currentSlide.imageFit || "cover",
                    }}
                  />
                </div>

                <div className="pt-3 px-1 d-flex align-items-start justify-content-between gap-2">
                  <div>
                    <div className="fw-bold text-white">
                      {currentSlide.cardTitle || currentSlide.title}
                    </div>
                    <small style={{ color: "#fde68a" }}>
                      {currentSlide.cardCaption || SCHOOL_INFO.tagline}
                    </small>
                  </div>
                  <span className="badge bg-warning text-dark fw-bold flex-shrink-0">
                    25 Dec
                  </span>
                </div>

                {/* Thumbnail Selector */}
                <div
                  className="d-flex gap-2 mt-3 pt-2 overflow-auto"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.16)" }}
                >
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className="p-0 rounded-2 overflow-hidden flex-shrink-0"
                      style={{
                        width: "66px",
                        height: "44px",
                        border:
                          idx === activeSlideIndex
                            ? "2px solid #fbbf24"
                            : "1px solid rgba(255,255,255,0.25)",
                        opacity: idx === activeSlideIndex ? 1 : 0.72,
                      }}
                      title={s.title}
                    >
                      <img
                        src={s.image}
                        alt={s.title}
                        onError={handleImageFallback}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Highlights */}
      <section id="academics" className="py-5 bg-white">
        <div className="container">
          <div className="row g-4">
            {HIGHLIGHTS.map((item) => (
              <div className="col-12 col-md-4" key={item.title}>
                <article className="h-100 rounded-4 border p-4 shadow-sm bg-white">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="p-2.5 rounded-3 bg-light border">
                      {item.icon}
                    </div>
                    <span className="badge rounded-pill text-bg-light border text-success fw-semibold">
                      {item.tag}
                    </span>
                  </div>
                  <h2 className="h5 fw-bold text-dark mb-2">{item.title}</h2>
                  <p className="text-secondary small mb-0 lh-base">
                    {item.desc}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Complete Curriculum Showcase */}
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
              style={{ maxWidth: "680px" }}
            >
              Explore Global Curriculum, Financial Literacy, AI &amp; Robotics,
              Space Education, and co-curricular learning tracks at{" "}
              {SCHOOL_INFO.name}.
            </p>
          </div>

          <div className="row g-4 mb-5">
            {CURRICULUM_MODULES.map((mod) => (
              <div className="col-12 col-md-6 col-xl-3" key={mod.id}>
                <div className="rounded-4 border bg-white shadow-sm h-100 d-flex flex-column justify-content-between overflow-hidden">
                  <div>
                    <a
                      href={mod.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-block"
                    >
                      <img
                        src={mod.image}
                        alt={`${mod.title} at ${SCHOOL_INFO.name}`}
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

          <div className="row g-3 g-md-4">
            {CO_CURRICULAR_CARDS.map((card) => (
              <div className="col-12 col-sm-6 col-lg-4" key={card.title}>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none d-block h-100"
                >
                  <div className="rounded-4 border bg-white shadow-sm d-flex align-items-center gap-3 p-3 h-100">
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
                        <h3 className="h6 fw-bold text-dark mb-0 d-inline-flex align-items-center gap-1">
                          {card.icon}
                          <span>{card.title}</span>
                        </h3>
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

      {/* 4. Key Metrics */}
      <section id="campus-life" className="py-5 bg-white">
        <div className="container">
          <div className="row g-3 g-md-4">
            {KEY_METRICS.map((metric) => (
              <div className="col-6 col-lg-3" key={metric.label}>
                <div className="rounded-4 border bg-light p-4 text-center h-100 d-flex flex-column justify-content-center">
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

      {/* 5. SEO Overview Section */}
      <section
        id="admissions-overview"
        aria-labelledby="seo-overview-title"
        className="py-5 bg-light border-top"
      >
        <div className="container">
          <div className="row align-items-center g-4 mb-4">
            <div className="col-12 col-lg-8">
              <span className="text-uppercase fw-bold small text-success">
                Admissions &amp; Campus Overview
              </span>
              <h2 id="seo-overview-title" className="fw-bold text-dark mt-1 mb-2">
                {SCHOOL_INFO.name} — School Education in Khizersarai, Gaya Ji
              </h2>
              <p className="text-secondary mb-0">
                Join us on <strong>{SCHOOL_INFO.inaugurationDate}</strong> for the
                inauguration of <strong>{SCHOOL_INFO.name}</strong> and{" "}
                <strong>{SCHOOL_INFO.sessionLabel}</strong>. Our curriculum
                combines strong academics with coding, AI, robotics, space
                education, financial literacy, sports, and creative arts.
              </p>
            </div>
            <div className="col-12 col-lg-4 text-lg-end">
              <div className="d-inline-flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowSidePopup(true)}
                  className="btn btn-dark fw-semibold d-inline-flex align-items-center gap-2"
                >
                  <Calendar size={16} />
                  <span>25 Dec Notice</span>
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success fw-semibold d-inline-flex align-items-center gap-2"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {SEO_ARTICLES.map((item) => (
              <div className="col-12 col-md-6" key={item.title}>
                <article className="rounded-4 border bg-white p-4 h-100 shadow-sm">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    {item.icon}
                    <h3 className="h6 fw-bold text-dark mb-0">{item.title}</h3>
                  </div>
                  <p className="small text-secondary mb-0 lh-base">{item.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Side Popup Card (Non-Blocking Right Side Drawer/Card) */}
      {showSidePopup && (
        <aside
          aria-label="25 December Inauguration and Admissions Side Notice"
          className="shadow-lg"
          style={{
            position: "fixed",
            top: "84px",
            right: "18px",
            width: "min(360px, calc(100vw - 36px))",
            zIndex: 1070,
            borderRadius: "16px",
            overflow: "hidden",
            backgroundColor: "#ffffff",
            border: "1px solid rgba(6, 95, 70, 0.25)",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #042420 0%, #0b4a40 100%)",
              color: "#ffffff",
              padding: "16px",
              position: "relative",
            }}
          >
            <button
              type="button"
              onClick={handleCloseSidePopup}
              aria-label="Close side notice"
              className="btn btn-sm btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                width: "28px",
                height: "28px",
              }}
            >
              <X size={14} />
            </button>

            <span className="badge bg-warning text-dark fw-bold mb-2">
              {SCHOOL_INFO.inaugurationDate} • ADMISSIONS OPEN
            </span>
            <h2 className="h6 fw-bold mb-1" style={{ color: "#ffffff" }}>
              Inauguration &amp; Admissions Start on {SCHOOL_INFO.inaugurationDate}
            </h2>
            <p className="small mb-0" style={{ color: "#a7f3d0" }}>
              {SCHOOL_INFO.sessionLabel} at {SCHOOL_INFO.name}
            </p>
          </div>

          <div className="p-3">
            <p className="small text-dark mb-2 lh-base">
              Campus inauguration and <strong>2026–27 Admissions</strong> begin
              on <strong>{SCHOOL_INFO.inaugurationDate}</strong>.
            </p>

            <div className="rounded-3 bg-light border p-2.5 mb-3 small text-dark">
              <div className="d-flex align-items-center gap-2 mb-1">
                <Calendar size={14} color="#065f46" />
                <span>
                  <strong>Date:</strong> {SCHOOL_INFO.inaugurationDate}
                </span>
              </div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <MapPin size={14} color="#065f46" />
                <span>
                  <strong>Location:</strong> {SCHOOL_INFO.location}
                </span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Phone size={14} color="#065f46" />
                <span>
                  <strong>Phone:</strong> {SCHOOL_INFO.phoneDisplay}
                </span>
              </div>
            </div>

            <div className="d-flex gap-2 mb-2">
              <a
                href={buildWhatsAppUrl(
                  "Hello The Harker School! I want admission details for 25 December 2026 Inauguration & 2026–27 Session."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-sm fw-semibold flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1.5"
              >
                <MessageCircle size={15} />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCloseSidePopup}
                className="btn btn-outline-secondary btn-sm fw-semibold"
              >
                Dismiss
              </button>
            </div>

            <label className="d-flex align-items-center gap-2 small text-secondary pt-2 border-top mb-0">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
              />
              <span>Don&apos;t show this side notice again</span>
            </label>
          </div>
        </aside>
      )}

      {/* 7. Floating WhatsApp Chat Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Harker School on WhatsApp"
        title="Chat on WhatsApp"
        className="btn btn-success rounded-pill shadow-lg d-inline-flex align-items-center gap-2 px-3 py-2 fw-semibold"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1060,
        }}
      >
        <MessageCircle size={20} />
        <span>WhatsApp Chat</span>
      </a>
    </main>
  );
};

export default Home;