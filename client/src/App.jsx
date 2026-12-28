
import { useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import BlogSection from "./components/blogs/BlogSection.jsx";
import BlogListing from "./components/blogs/BlogListing.jsx";
import BlogDetails from "./components/blogs/BlogDetails.jsx";
import BlogNotFound from "./components/blogs/BlogNotFound.jsx";
import {
  DEFAULT_SEO,
  parseRoute,
  scrollToHash,
  setJsonLd,
  updatePageSEO,
} from "./components/blogs/blogUtils.js";

const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://www.nestofficeservices.com/#business",
      "name": "NestOffice Services",
      "url": "https://www.nestofficeservices.com/",
      "description": "NestOffice Services is a one-stop office setup and office maintenance company serving businesses in Andheri and Mumbai. Services include office setup, office renovation, office interior fit-outs, office repair and maintenance, electrical and power infrastructure, HVAC, plumbing, IT networking, office furniture and pest control. Businesses can manage multiple office requirements through one reliable point of contact.",
      "parentOrganization": {
        "@id": "https://nestsquareconsultant.com/#organization"
      },
      "logo": "https://www.nestofficeservices.com/logo.png",
      "image": "https://www.nestofficeservices.com/logo.png",
      "telephone": "+91 93266 54908",
      "email": "support@nestofficeservices.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "401, Patel Commercial, Above HDFC Bank, Opp T Series Building, New Link Road, Andheri West",
        "addressLocality": "Mumbai",
        "addressRegion": "Maharashtra",
        "postalCode": "400053",
        "addressCountry": "IN"
      },
      "areaServed": [
        {
          "@type": "Place",
          "name": "Andheri, Mumbai, Maharashtra, India"
        },
        {
          "@type": "City",
          "name": "Mumbai",
          "sameAs": "https://en.wikipedia.org/wiki/Mumbai"
        }
      ],
      "knowsAbout": [
        "Office Setup Services in Andheri",
        "Office Maintenance Services in Andheri",
        "Office Setup Company in Andheri",
        "Office Renovation Services in Andheri",
        "Office Interior Contractors in Andheri",
        "Office Interior Designers in Andheri",
        "Office Repair and Maintenance Services in Andheri",
        "Office Electrical Maintenance Services in Andheri",
        "Office AC Maintenance Services in Andheri",
        "Office Interior Fit-Out Services in Andheri",
        "Office Setup Services in Mumbai",
        "Office Maintenance Services in Mumbai",
        "Office Renovation Services in Mumbai",
        "Office Interior Contractors in Mumbai",
        "Office Interior Fit-Out Services in Mumbai",
        "Office Repair and Maintenance Services in Mumbai",
        "Commercial Office Electrical Services in Mumbai"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Office Setup and Maintenance Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#office-setup"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#office-maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#office-fitouts"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#office-renovation"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#electrical-services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#hvac-services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#plumbing-services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#it-networking"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#office-furniture"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@id": "https://www.nestofficeservices.com/#pest-hygiene"
            }
          }
        ]
      }
    },
    {
      "@type": "Organization",
      "@id": "https://nestsquareconsultant.com/#organization",
      "name": "Nest Square Consultant",
      "url": "https://nestsquareconsultant.com/"
    },
    {
      "@type": "WebSite",
      "@id": "https://www.nestofficeservices.com/#website",
      "url": "https://www.nestofficeservices.com/",
      "name": "NestOffice Services",
      "publisher": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.nestofficeservices.com/#webpage",
      "url": "https://www.nestofficeservices.com/",
      "name": "Office Setup and Maintenance Services in Andheri",
      "description": "Explore one-stop office setup, office renovation, office interior fit-out and office maintenance services in Andheri. NestOffice Services helps businesses manage office requirements through one reliable service partner.",
      "isPartOf": {
        "@id": "https://www.nestofficeservices.com/#website"
      },
      "about": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "mainEntity": {
        "@id": "https://www.nestofficeservices.com/#business"
      },
      "inLanguage": "en-IN"
    }
  ]
};

export default function App({ initialPath }) {
  const [route, setRoute] = useState(() =>
    parseRoute(
      initialPath !== undefined
        ? initialPath
        : typeof window !== "undefined"
        ? window.location.pathname
        : "/"
    )
  );

  useEffect(() => {
    const syncRoute = (e) => {
      const nextRoute = parseRoute(window.location.pathname);
      setRoute(nextRoute);

      const hash = e?.detail?.hash
        ? `#${e.detail.hash}`
        : window.location.hash;

      if (hash) {
        window.setTimeout(() => scrollToHash(hash), 40);
      } else if (e?.type === "nest:navigate") {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };

    window.addEventListener("popstate", syncRoute);
    window.addEventListener("nest:navigate", syncRoute);

    // Handle initial hash on direct load (e.g., /#contact)
    if (window.location.hash) {
      window.setTimeout(() => scrollToHash(window.location.hash), 80);
    }

    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("nest:navigate", syncRoute);
    };
  }, []);

  const lastTrackedPathRef = useRef(null);

  useEffect(() => {
    if (route.view === "home") {
      updatePageSEO(DEFAULT_SEO);
      setJsonLd("blog-page-schema", null);
    }
  }, [route.view]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return;
    }

    const currentPath = window.location.pathname;
    if (lastTrackedPathRef.current === currentPath) {
      return;
    }
    lastTrackedPathRef.current = currentPath;

    window.gtag("event", "page_view", {
      page_path: currentPath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [route.view, route.slug]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <a
        href="#main-content"
        className="skip-link visually-hidden"
        style={{ position: "absolute", top: "-100px" }}
        onFocus={(e) => e.currentTarget.classList.remove("visually-hidden")}
        onBlur={(e) => e.currentTarget.classList.add("visually-hidden")}
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
       {route.view === "home" && (
  <>
    <Hero />
    <About />
    <Services />
    <HowItWorks />
    <Testimonials />
    <FAQ />

    {/* 
      HOMEPAGE BLOG SECTION - CURRENTLY DISABLED

      <BlogSection />

      NOTE:
      BlogSection is intentionally not displayed on the homepage.
      Keep the homepage clean without the blog grid.
      The complete blog grid should only appear on the separate /blog/ page.

      To enable homepage blogs in the future, uncomment <BlogSection />.
    */}

    <ContactForm />
  </>
)}

        {route.view === "listing" && <BlogListing />}

        {route.view === "detail" && <BlogDetails slug={route.slug} />}

        {route.view === "not-found" && <BlogNotFound slug={route.slug} />}
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
