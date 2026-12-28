import { useState, useEffect, useId, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES } from "./servicesData.js";
import "./Services.css";

const ICONS = {
  "office-search": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  "interior-fitout": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  "civil-interior": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  "mep-it": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  "electrical": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  "Electrical": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  "hvac": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a4 4 0 0 1 4 4c0 3-4 6-4 6s-4-3-4-6a4 4 0 0 1 4-4z" />
      <path d="M22 12a4 4 0 0 1-4 4c-3 0-6-4-6-4s3-4 6-4a4 4 0 0 1 4 4z" />
      <path d="M12 22a4 4 0 0 1-4-4c0-3 4-6 4-6s4 3 4 6a4 4 0 0 1-4 4z" />
      <path d="M2 12a4 4 0 0 1 4-4c3 0 6 4 6 4s-3 4-6 4a4 4 0 0 1-4-4z" />
    </svg>
  ),
  "HVAC": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a4 4 0 0 1 4 4c0 3-4 6-4 6s-4-3-4-6a4 4 0 0 1 4-4z" />
      <path d="M22 12a4 4 0 0 1-4 4c-3 0-6-4-6-4s3-4 6-4a4 4 0 0 1 4 4z" />
      <path d="M12 22a4 4 0 0 1-4-4c0-3 4-6 4-6s4 3 4 6a4 4 0 0 1-4 4z" />
      <path d="M2 12a4 4 0 0 1 4-4c3 0 6 4 6 4s-3 4-6 4a4 4 0 0 1-4-4z" />
    </svg>
  ),
  "plumbing": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  "it-networking": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  "IT & Networking": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  "office-furniture": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
      <path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  ),
  "Office Furniture": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
      <path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  ),
  "hygiene": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  "Hygiene": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  "pest-hygiene": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
};

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 290,
  damping: 28,
  mass: 0.9,
};

// Triple array for seamless infinite bidirectional looping: [cloneBefore, middleOriginal, cloneAfter]
const TOTAL = SERVICES.length;
const LOOP_ITEMS = [
  ...SERVICES.map((s, i) => ({ ...s, _loopKey: `pre-${s.id}`, _origIdx: i, _setIdx: 0 })),
  ...SERVICES.map((s, i) => ({ ...s, _loopKey: `mid-${s.id}`, _origIdx: i, _setIdx: 1 })),
  ...SERVICES.map((s, i) => ({ ...s, _loopKey: `post-${s.id}`, _origIdx: i, _setIdx: 2 })),
];

export default function Services() {
  // activeSelection holds { svc, loopKey } so Framer Motion layoutId matches the exact clicked card instance
  const [activeSelection, setActiveSelection] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const trackRef = useRef(null);
  const isJumpingRef = useRef(false);
  const uid = useId();

  const activeService = activeSelection?.svc || null;
  const activeLoopKey = activeSelection?.loopKey || null;

  // Measure single card step width (card width + 24px gap)
  const getStepWidth = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 360;
    const cardEl = el.querySelector(".modal-card");
    return cardEl ? cardEl.offsetWidth + 24 : 360;
  }, []);

  // Position scroll at the start of the middle (original) set on mount & resize
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const initPosition = () => {
      const step = getStepWidth();
      el.scrollLeft = TOTAL * step;
    };
    initPosition();
    window.addEventListener("resize", initPosition);
    return () => window.removeEventListener("resize", initPosition);
  }, [getStepWidth]);

  // Lock body scroll & Escape listener when a modal card is open
  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveSelection(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeService]);

  // Handle infinite loop wrap-around & active dot calculation
  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || isJumpingRef.current) return;

    const step = getStepWidth();
    const singleSetWidth = TOTAL * step;
    const rawIndex = Math.round(el.scrollLeft / step);
    const normalizedIdx = ((rawIndex % TOTAL) + TOTAL) % TOTAL;
    setCurrentIdx(normalizedIdx);

    // If scrolled into the first clone set or third clone set, silently jump back to middle set
    if (el.scrollLeft <= step * 0.5) {
      isJumpingRef.current = true;
      el.style.scrollBehavior = "auto";
      el.scrollLeft += singleSetWidth;
      requestAnimationFrame(() => {
        el.style.scrollBehavior = "";
        isJumpingRef.current = false;
      });
    } else if (el.scrollLeft >= singleSetWidth * 2 - step * 0.5) {
      isJumpingRef.current = true;
      el.style.scrollBehavior = "auto";
      el.scrollLeft -= singleSetWidth;
      requestAnimationFrame(() => {
        el.style.scrollBehavior = "";
        isJumpingRef.current = false;
      });
    }
  };

  // Scroll forward or backward by 1 card (infinite)
  const scrollBySlide = useCallback(
    (dir) => {
      const el = trackRef.current;
      if (!el) return;
      const step = getStepWidth();
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    },
    [getStepWidth]
  );

  // Jump smoothly to a specific slide in the middle set
  const scrollToSlide = (targetIdx) => {
    const el = trackRef.current;
    if (!el) return;
    const step = getStepWidth();
    el.scrollTo({ left: (TOTAL + targetIdx) * step, behavior: "smooth" });
  };

  // Auto-scroll every 3 seconds when not hovering and no modal card is opened
  useEffect(() => {
    if (isHovered || activeService) return;
    const timer = setInterval(() => {
      scrollBySlide(1);
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered, activeService, scrollBySlide]);

  const handleEnquire = (serviceId) => {
    setActiveSelection(null);
    const target = document.querySelector("#contact");
    if (target) {
      const headerH = document.querySelector(".header")?.offsetHeight || 72;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - headerH,
        behavior: "smooth",
      });
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("preselectService", { detail: serviceId }));
      }, 300);
    }
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#office-setup",
      "name": "Office Setup Services in Andheri",
      "alternateName": [
        "Office Setup Company in Andheri",
        "Office Setup Services in Mumbai"
      ],
      "serviceType": "Complete Office Setup Services",
      "description": "NestOffice Services provides complete office setup services in Andheri for businesses establishing a new workspace. As an office setup company in Andheri, NestOffice helps coordinate office search and leasing, customised office interiors, office furniture, electrical infrastructure, HVAC, plumbing and IT networking. Businesses looking for office setup services in Mumbai can access multiple office setup requirements through one reliable point of contact.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#office-maintenance",
      "name": "Office Maintenance Services in Andheri",
      "alternateName": [
        "Office Repair and Maintenance Services in Andheri",
        "Office Maintenance Services in Mumbai"
      ],
      "serviceType": "Office Repair and Maintenance",
      "description": "NestOffice Services offers office maintenance services in Andheri for businesses that need reliable support for their existing workspaces. Office repair and maintenance services include civil and interior maintenance, electrical maintenance, HVAC and AC maintenance, plumbing, IT networking and other office-related repair requirements. Businesses seeking office maintenance services in Mumbai can coordinate multiple maintenance needs through one service partner.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#office-fitouts",
      "name": "Office Interior Fit-Out Services in Andheri",
      "alternateName": [
        "Office Interior Contractors in Andheri",
        "Office Interior Designers in Andheri",
        "Office Interior Fit-Out Services in Mumbai"
      ],
      "serviceType": "Office Interior Fit-Outs",
      "description": "NestOffice Services provides customised office interior fit-out services in Andheri for businesses creating or upgrading their workspaces. Office interior contractors help coordinate office layout, interior execution, workstation planning and related office setup requirements. Businesses searching for office interior designers in Andheri or office interior fit-out services in Mumbai can contact NestOffice for customised commercial office solutions.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#office-renovation",
      "name": "Office Renovation Services in Andheri",
      "alternateName": [
        "Office Renovation Services in Mumbai",
        "Office Interior Renovation Services"
      ],
      "serviceType": "Office Renovation and Refurbishment",
      "description": "NestOffice Services provides office renovation services in Andheri for businesses planning workspace upgrades, refurbishment, expansion or interior improvements. Office renovation solutions may include civil and interior work, office layout changes, electrical upgrades and coordination of related office services. Businesses looking for office renovation services in Mumbai can work with one service partner to manage their office improvement requirements.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#electrical-services",
      "name": "Office Electrical Maintenance Services in Andheri",
      "alternateName": [
        "Commercial Office Electrical Services in Mumbai",
        "Office Electrical Maintenance Services in Mumbai"
      ],
      "serviceType": "Office Electrical and Power Infrastructure",
      "description": "NestOffice Services provides office electrical maintenance services in Andheri for commercial workspaces. Services include office electrical maintenance, electrical repairs and office power infrastructure requirements, subject to the project's scope. Businesses looking for commercial office electrical services in Mumbai can coordinate office electrical work through one reliable service provider.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#hvac-services",
      "name": "Office AC Maintenance Services in Andheri",
      "alternateName": [
        "HVAC Maintenance Services in Andheri",
        "Office AC Maintenance Services in Mumbai"
      ],
      "serviceType": "Office HVAC and Air Conditioning",
      "description": "NestOffice Services provides office AC maintenance services in Andheri for businesses requiring air conditioning and HVAC support. Office HVAC services include maintenance and related installation or repair work according to the service scope. Businesses looking for office AC maintenance services in Mumbai can contact NestOffice to coordinate their office HVAC requirements.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#plumbing-services",
      "name": "Office Plumbing and Water Management Services in Andheri",
      "alternateName": [
        "Commercial Plumbing Services in Mumbai",
        "Office Plumbing Maintenance Services"
      ],
      "serviceType": "Office Plumbing and Water Management",
      "description": "NestOffice Services coordinates office plumbing and water management services in Andheri for commercial workspaces. Office plumbing maintenance may include plumbing repairs, water-related infrastructure and other office plumbing requirements within the agreed service scope. Businesses seeking commercial plumbing services in Mumbai can connect with NestOffice for reliable office support.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#it-networking",
      "name": "Office IT and Networking Maintenance Services in Andheri",
      "alternateName": [
        "Office IT Maintenance Services in Mumbai",
        "Office Networking Services in Andheri"
      ],
      "serviceType": "Office IT and Networking Maintenance",
      "description": "NestOffice Services provides office IT and networking maintenance services in Andheri for businesses setting up or maintaining their office infrastructure. Services include office networking support, network infrastructure maintenance and related office IT requirements within the agreed scope. Businesses looking for office IT maintenance services in Mumbai can coordinate their office networking needs through one service partner.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#office-furniture",
      "name": "Office Furniture and Workstation Solutions in Andheri",
      "alternateName": [
        "Office Furniture Services in Mumbai",
        "Office Workstation Solutions in Andheri"
      ],
      "serviceType": "Office Furniture and Workstations",
      "description": "NestOffice Services provides office furniture and workstation solutions in Andheri for businesses setting up, expanding or upgrading their workspaces. Office furniture and workstation requirements can be coordinated as part of complete office setup and interior fit-out projects. Businesses looking for office furniture solutions in Mumbai can contact NestOffice for office workspace requirements.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.nestofficeservices.com/#pest-hygiene",
      "name": "Office Pest Control and Facility Hygiene Services in Andheri",
      "alternateName": [
        "Commercial Pest Control Services in Mumbai",
        "Office Pest Control Services in Andheri"
      ],
      "serviceType": "Office Pest Control and Hygiene",
      "description": "NestOffice Services offers office pest control and facility hygiene services in Andheri for commercial workspaces. Businesses can coordinate office pest control and hygiene-related requirements as part of their office setup or maintenance needs. Companies searching for commercial pest control services in Mumbai can contact NestOffice to discuss the services available for their office premises.",
      "provider": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Andheri, Mumbai, Maharashtra, India"
      }
    }
  ]
})
      }}
    />

    <section
      id="services"
      className="services-section section"
      aria-labelledby="services-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container">
        {/* Section Header + Carousel Arrow Controls */}
        <div className="services-header-row">
          <div>
            <div className="section-eyebrow-wrap">
              <span className="section-eyebrow">Customise Solutions</span>
            </div>
            <h2 id="services-title" className="type-headline services-title">
              One-Stop Solutions for All Your Office Requirements
            </h2>
            <p className="type-body section-sub">
              From discovering suitable office locations to customised fit-outs, corporate relocation, repairs, and ongoing upkeep, explore our complete range of workplace solutions. Whether you need Office Setup Services in Andheri or Office Maintenance Services in Andheri, our team helps coordinate your requirements under one roof.
            </p>
          </div>

          <div className="services-header-controls">
            <div className="services-carousel-nav" role="group" aria-label="Services carousel controls">
              <button
                type="button"
                className="services-carousel-btn"
                onClick={() => scrollBySlide(-1)}
                aria-label="Previous service"
              >
                ←
              </button>
              <button
                type="button"
                className="services-carousel-btn"
                onClick={() => scrollBySlide(1)}
                aria-label="Next service"
              >
                →
              </button>
            </div>

            <a
              href="/#contact"
              className="services-header-link"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Request a quotation →
            </a>
          </div>
        </div>

        {/* Infinite Carousel Viewport & Track */}
        <div className="services-carousel-viewport">
          <div
            ref={trackRef}
            className="services-carousel-track"
            onScroll={handleTrackScroll}
            role="region"
            aria-label="Service categories infinite carousel"
            tabIndex={0}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollBySlide(-1);
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollBySlide(1);
              }
            }}
          >
            {LOOP_ITEMS.map((svc) => (
              <motion.article
                key={svc._loopKey}
                layoutId={`modal-card-${svc._loopKey}-${uid}`}
                transition={SPRING_TRANSITION}
                className="modal-card"
                onClick={() => setActiveSelection({ svc, loopKey: svc._loopKey })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSelection({ svc, loopKey: svc._loopKey });
                  }
                }}
                tabIndex={svc._setIdx === 1 ? 0 : -1}
                aria-label={`${svc.name} — Click to view full service details`}
              >
                {/* Card Media Preview */}
                <motion.div
                  layoutId={`modal-image-wrap-${svc._loopKey}-${uid}`}
                  transition={SPRING_TRANSITION}
                  className="modal-card__media"
                >
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="modal-card__img"
                    loading="lazy"
                  />
                  <div className="modal-card__media-overlay" aria-hidden="true" />

                  <span className="modal-card__num-pill">{svc.num}</span>

                  <span className="modal-card__expand-btn" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                  </span>
                </motion.div>

                {/* Card Content */}
                <div className="modal-card__body">
                  <motion.div
                    layoutId={`modal-tag-${svc._loopKey}-${uid}`}
                    transition={SPRING_TRANSITION}
                    className="modal-card__tag-row"
                  >
                    <span className="modal-card__icon" aria-hidden="true">
                      {ICONS[svc.id] || ICONS["office-search"]}
                    </span>
                    <span className="modal-card__tag">{svc.tag}</span>
                  </motion.div>

                  <motion.h3
                    layoutId={`modal-title-${svc._loopKey}-${uid}`}
                    transition={SPRING_TRANSITION}
                    className="modal-card__title"
                  >
                    {svc.name}
                  </motion.h3>

                  <p className="modal-card__excerpt">{svc.description}</p>

                  <div className="modal-card__footer">
                    <span className="modal-card__feature-chip">
                      {svc.features[0]}
                    </span>
                    <span className="modal-card__action-text">
                      View details ↗
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Carousel Pagination Dots & Progress Indicator */}
          <div className="services-carousel-footer">
            <div className="services-carousel-dots" role="tablist" aria-label="Select service slide">
              {SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={currentIdx === idx}
                  aria-label={`Slide ${idx + 1}: ${svc.name}`}
                  className={`services-carousel-dot ${currentIdx === idx ? "services-carousel-dot--active" : ""
                    }`}
                  onClick={() => scrollToSlide(idx)}
                />
              ))}
            </div>

            <span className="services-carousel-counter" aria-live="polite">
              0{currentIdx + 1} / 0{SERVICES.length}
            </span>
          </div>
        </div>
      </div>

      {/* Expanded Modal Overlay & Shared-Layout Card */}
      <AnimatePresence>
        {activeService && activeLoopKey && (
          <div
            className="modal-card-portal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`expanded-title-${activeService.id}`}
          >
            {/* Backdrop */}
            <motion.div
              className="modal-card-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setActiveSelection(null)}
            />

            {/* Expanded Card */}
            <div className="modal-card-stage" onClick={() => setActiveSelection(null)}>
              <motion.div
                layoutId={`modal-card-${activeLoopKey}-${uid}`}
                transition={SPRING_TRANSITION}
                className="modal-card-expanded"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Static Close Button (pinned to top-right of modal card) */}
                <button
                  type="button"
                  className="modal-card-expanded__close"
                  onClick={() => setActiveSelection(null)}
                  aria-label="Close service modal"
                >
                  ✕
                </button>

                <div className="modal-card-expanded__scroll">
                  {/* Expanded Hero Image */}
                  <motion.div
                    layoutId={`modal-image-wrap-${activeLoopKey}-${uid}`}
                    transition={SPRING_TRANSITION}
                    className="modal-card-expanded__media"
                  >
                    <img
                      src={activeService.image}
                      alt={activeService.name}
                      className="modal-card-expanded__img"
                    />
                    <div className="modal-card-expanded__media-gradient" aria-hidden="true" />
                    <span className="modal-card__num-pill modal-card__num-pill--lg">
                      {activeService.num}
                    </span>
                  </motion.div>

                  {/* Expanded Body */}
                  <div className="modal-card-expanded__body">
                    <motion.div
                      layoutId={`modal-tag-${activeLoopKey}-${uid}`}
                      transition={SPRING_TRANSITION}
                      className="modal-card__tag-row"
                    >
                      <span className="modal-card__icon" aria-hidden="true">
                        {ICONS[activeService.id] || ICONS["office-search"]}
                      </span>
                      <span className="modal-card__tag">{activeService.tag}</span>
                    </motion.div>

                    <motion.h3
                      id={`expanded-title-${activeService.id}`}
                      layoutId={`modal-title-${activeLoopKey}-${uid}`}
                      transition={SPRING_TRANSITION}
                      className="modal-card-expanded__title"
                    >
                      {activeService.name}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ delay: 0.08, duration: 0.22 }}
                      className="modal-card-expanded__details"
                    >
                      <p className="modal-card-expanded__desc">
                        {activeService.description}
                      </p>

                      {activeService.extendedDescription && (
                        <p className="modal-card-expanded__desc modal-card-expanded__desc--extra">
                          {activeService.extendedDescription}
                        </p>
                      )}

                      <div className="modal-card-expanded__features-box">
                        <span className="modal-card-expanded__features-label">
                          Included Scope &amp; Capabilities
                        </span>
                        <ul className="modal-card-expanded__features-list">
                          {activeService.features.map((feat) => (
                            <li key={feat} className="modal-card-expanded__feature-item">
                              <span className="modal-card-expanded__check" aria-hidden="true">
                                ✓
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="modal-card-expanded__actions">
                        <button
                          type="button"
                          className="modal-card-expanded__cta"
                          onClick={() => handleEnquire(activeService.id)}
                        >
                          <span className="modal-card-expanded__cta-pill">
                            Enquire About {activeService.name}
                          </span>
                          <span className="modal-card-expanded__cta-bridge" aria-hidden="true" />
                          <span className="modal-card-expanded__cta-circle" aria-hidden="true">
                            ↗
                          </span>
                        </button>

                        <button
                          type="button"
                          className="btn btn--secondary"
                          onClick={() => setActiveSelection(null)}
                        >
                          Close Preview
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
    </>
  );
}
