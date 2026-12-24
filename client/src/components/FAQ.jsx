import { useState } from "react";
import "./FAQ.css";

const FAQS = [
  {
    q: "What office setup services does NestOffice Services provide in Andheri?",
    a: "We provide end-to-end workplace solutions, including commercial property search and leasing, office interior design, fit-outs, furniture, IT infrastructure, electrical installations, HVAC, and other essential office setup requirements.",
  },
  {
    q: "Do you provide office renovation and maintenance services?",
    a: "Yes. We assist businesses with civil and interior repairs, electrical maintenance, AC servicing, plumbing, IT and networking support, furniture repairs, and other workplace maintenance requirements. Our Office Repair and Maintenance Services in Andheri help businesses keep their workspaces functional.",
  },
  {
    q: "Can I get all my office requirements handled through one service provider?",
    a: "Yes. NestOffice Services offers a one-stop solution for office setup, renovation, interior fit-outs, and maintenance. Instead of coordinating with multiple vendors, you can reach out to one team for your different commercial office requirements.",
  },
  {
    q: "Do you provide electrical and AC maintenance for commercial offices?",
    a: "Yes. We support commercial workplaces with electrical installations, system upgrades, and preventive servicing through our Office Electrical Maintenance Services in Andheri. We also assist with air conditioning servicing, repairs, and cooling system requirements through our Office AC Maintenance Services in Andheri.",
  },
  {
    q: "Do you provide customised office interior design and fit-out solutions?",
    a: "Yes. We help businesses plan and develop workspaces through customised layouts, 3D designs, modular workstations, interior execution, and fit-out solutions. Our Office Interior Fit-Out Services in Andheri are designed around your workspace requirements, business operations, and available space.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (i) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="faq-section section" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <div className="container faq-container">
        <div className="faq-header">
          <div className="section-eyebrow-wrap">
            <span className="section-eyebrow">Common Queries</span>
          </div>
          <h2 id="faq-heading" className="type-headline faq-title">
            Frequently Asked Questions
          </h2>
          <p className="type-body faq-sub">
            Find answers to common questions about our office setup, renovation, interior fit-out, and maintenance services in Andheri.
          </p>
        </div>

        <dl className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = openIdx === i;
            const id = `faq-answer-${i}`;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? "faq-item--open" : ""}`}>
                <dt>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    id={`faq-btn-${i}`}
                  >
                    <span className="faq-question__text">{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </dt>
                <dd
                  id={id}
                  className={`faq-answer ${isOpen ? "faq-answer--open" : ""}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer__inner">
                    <p className="type-body">{item.a}</p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
