import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { submitEnquiry } from "../../services/contactApi.js";
import "./BlogEnquiryForm.css";

const COUNTRY_CODES = [
  { code: "+91", label: "India (+91)", short: "IN", flag: "🇮🇳" },
  { code: "+971", label: "UAE (+971)", short: "AE", flag: "🇦🇪" },
  { code: "+1", label: "USA (+1)", short: "US", flag: "🇺🇸" },
  { code: "+44", label: "UK (+44)", short: "GB", flag: "🇬🇧" },
  { code: "+65", label: "Singapore (+65)", short: "SG", flag: "🇸🇬" },
];

const INITIAL_FORM = {
  fullName: "",
  countryCode: "+91",
  phone: "",
  email: "",
  message: "",
  _hp: "",
};

function validate(fields) {
  const errs = {};

  if (!fields.fullName.trim()) {
    errs.fullName = "Name is required.";
  } else if (fields.fullName.trim().length > 100) {
    errs.fullName = "Name must not exceed 100 characters.";
  }

  const cleanPhone = fields.phone.trim();
  if (!cleanPhone) {
    errs.phone = "Mobile number is required.";
  } else if (!/^[\d\s\-().]{6,16}$/.test(cleanPhone)) {
    errs.phone = "Please enter a valid mobile number.";
  }

  const cleanEmail = fields.email.trim();
  if (!cleanEmail) {
    errs.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    errs.email = "Please enter a valid email address.";
  }

  const cleanMessage = fields.message.trim();
  if (!cleanMessage) {
    errs.message = "Message is required.";
  } else if (cleanMessage.length < 10) {
    errs.message = "Message must be at least 10 characters.";
  } else if (cleanMessage.length > 2000) {
    errs.message = "Message must not exceed 2000 characters.";
  }

  return errs;
}

export default function BlogEnquiryForm({ defaultService = "hvac" }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMsg, setServerMsg] = useState("");
  const submitting = useRef(false);

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.code === form.countryCode) || COUNTRY_CODES[0];

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return;

    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstField = Object.keys(errs)[0];
      document.getElementById(`blog-field-${firstField}`)?.focus();
      return;
    }

    submitting.current = true;
    setStatus("loading");
    setErrors({});

    try {
      const payload = {
        fullName: form.fullName.trim(),
        companyName: "",
        email: form.email.trim(),
        phone: `${form.countryCode} ${form.phone.trim()}`,
        service: defaultService,
        message: form.message.trim(),
        consent: true,
        _hp: form._hp,
      };

      const result = await submitEnquiry(payload);
      if (result.success) {
        setStatus("success");
        setServerMsg(
          result.message ||
            "Thank you for contacting us. Your enquiry has been submitted successfully."
        );
        setForm(INITIAL_FORM);
      } else {
        setStatus("error");
        setServerMsg(result.message || "Please correct the highlighted fields.");
        if (result.errors) setErrors(result.errors);
      }
    } catch {
      setStatus("error");
      setServerMsg(
        "Unable to reach the server. Please check your connection and try again."
      );
    } finally {
      submitting.current = false;
    }
  };

  if (status === "success") {
    return (
      <div className="blog-enquiry-card" role="alert" aria-live="polite">
        <div className="blog-enquiry-success">
          <div className="blog-enquiry-success__icon" aria-hidden="true">
            ✓
          </div>
          <h2 className="blog-enquiry-success__title">Enquiry Received</h2>
          <p className="blog-enquiry-success__msg">{serverMsg}</p>
          <button
            type="button"
            className="blog-enquiry-submit"
            onClick={() => setStatus("idle")}
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="blog-enquiry-card"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Enquiry Form"
    >
      {/* Honeypot */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="blog-field-hp">Do not fill this field</label>
        <input
          id="blog-field-hp"
          name="_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form._hp}
          onChange={handleChange("_hp")}
        />
      </div>

      {status === "error" && (
        <div className="blog-enquiry-error-banner" role="alert">
          {serverMsg}
        </div>
      )}

      {/* Name * */}
      <div className="blog-enquiry-group">
        <label htmlFor="blog-field-fullName" className="blog-enquiry-label">
          Name <span className="blog-enquiry-req">*</span>
        </label>
        <input
          id="blog-field-fullName"
          name="fullName"
          type="text"
          className={`blog-enquiry-input ${
            errors.fullName ? "blog-enquiry-input--error" : ""
          }`}
          value={form.fullName}
          onChange={handleChange("fullName")}
          placeholder="Enter Your First Name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "blog-err-fullName" : undefined}
          disabled={status === "loading"}
        />
        {errors.fullName && (
          <p id="blog-err-fullName" className="blog-enquiry-helper-error">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Mobile Number * */}
      <div className="blog-enquiry-group">
        <label htmlFor="blog-field-phone" className="blog-enquiry-label">
          Mobile Number <span className="blog-enquiry-req">*</span>
        </label>
        <div
          className={`blog-enquiry-phone-wrap ${
            errors.phone ? "blog-enquiry-phone-wrap--error" : ""
          }`}
        >
          <div className="blog-enquiry-country">
            <span className="blog-enquiry-flag" aria-hidden="true">
              {selectedCountry.short === "IN" ? (
                <svg
                  width="20"
                  height="14"
                  viewBox="0 0 24 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="24" height="5.33" fill="#FF9933" />
                  <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
                  <rect y="10.67" width="24" height="5.33" fill="#138808" />
                  <circle cx="12" cy="8" r="1.8" stroke="#000080" strokeWidth="0.7" fill="none" />
                </svg>
              ) : (
                selectedCountry.flag
              )}
            </span>
            <ChevronDown
              size={13}
              className="blog-enquiry-country-arrow"
              aria-hidden="true"
            />
            <select
              aria-label="Country dialing code"
              className="blog-enquiry-country-select"
              value={form.countryCode}
              onChange={handleChange("countryCode")}
              disabled={status === "loading"}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.label}
                </option>
              ))}
            </select>
          </div>

          <input
            id="blog-field-phone"
            name="phone"
            type="tel"
            className="blog-enquiry-phone-input"
            value={form.phone}
            onChange={handleChange("phone")}
            placeholder="Mobile Number"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "blog-err-phone" : undefined}
            disabled={status === "loading"}
          />
        </div>
        {errors.phone && (
          <p id="blog-err-phone" className="blog-enquiry-helper-error">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Email * */}
      <div className="blog-enquiry-group">
        <label htmlFor="blog-field-email" className="blog-enquiry-label">
          Email <span className="blog-enquiry-req">*</span>
        </label>
        <input
          id="blog-field-email"
          name="email"
          type="email"
          className={`blog-enquiry-input ${
            errors.email ? "blog-enquiry-input--error" : ""
          }`}
          value={form.email}
          onChange={handleChange("email")}
          placeholder="Email Address"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "blog-err-email" : undefined}
          disabled={status === "loading"}
        />
        {errors.email && (
          <p id="blog-err-email" className="blog-enquiry-helper-error">
            {errors.email}
          </p>
        )}
      </div>

      {/* Message * */}
      <div className="blog-enquiry-group">
        <label htmlFor="blog-field-message" className="blog-enquiry-label">
          Message <span className="blog-enquiry-req">*</span>
        </label>
        <textarea
          id="blog-field-message"
          name="message"
          rows={4}
          className={`blog-enquiry-textarea ${
            errors.message ? "blog-enquiry-input--error" : ""
          }`}
          value={form.message}
          onChange={handleChange("message")}
          placeholder="Write a Message"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "blog-err-message" : undefined}
          disabled={status === "loading"}
        />
        {errors.message && (
          <p id="blog-err-message" className="blog-enquiry-helper-error">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="blog-enquiry-submit"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Submitting..." : "Submit Form"}
      </button>

      <noscript>
        <p className="blog-enquiry-helper" style={{ marginTop: "10px", fontSize: "13px", lineHeight: 1.5 }}>
          JavaScript is disabled. Reach us directly at{" "}
          <a href="mailto:support@nestofficeservices.com" style={{ textDecoration: "underline" }}>
            support@nestofficeservices.com
          </a>{" "}
          or{" "}
          <a href="tel:+919326654908" style={{ textDecoration: "underline" }}>
            +91 93266 54908
          </a>
          .
        </p>
      </noscript>
    </form>
  );
}
