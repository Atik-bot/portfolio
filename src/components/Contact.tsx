import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiMapPin, FiPhone } from "react-icons/fi";
import portfolio from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import "./Contact.css";

// "+8801782980062" -> "+880 1782 980062"
const prettyPhone = (phone: string) => phone.replace(/^(\+880)(\d{4})(\d+)$/, "$1 $2 $3");

export default function Contact() {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied("idle"), 2400);
  };

  const channels = [
    { icon: <FiGithub aria-hidden="true" />, label: "GitHub", value: "Atik-bot", href: portfolio.github, external: true },
    { icon: <FiLinkedin aria-hidden="true" />, label: "LinkedIn", value: "atik-shahrier-rakir", href: portfolio.linkedin, external: true },
    { icon: <FiPhone aria-hidden="true" />, label: "Phone", value: prettyPhone(portfolio.phone), href: `tel:${portfolio.phone}`, external: false },
    { icon: <FiDownload aria-hidden="true" />, label: "Résumé", value: "Download PDF", href: portfolio.resume, external: false, download: true },
  ];

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="section-head__label mono" data-reveal>
          <span>07</span>
          <span>Contact</span>
        </p>

        <h2 id="contact-title" className="contact__title" data-reveal style={cssVars({ "--reveal-delay": 1 })}>
          Have a problem worth solving? <span className="serif accent">Let's talk.</span>
        </h2>

        <div className="contact__email" data-reveal style={cssVars({ "--reveal-delay": 2 })}>
          <a className="contact__email-link" href={`mailto:${portfolio.email}`}>
            {portfolio.email}
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <button type="button" className="contact__copy" onClick={copyEmail}>
            {copied === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            {copied === "copied" ? "Copied" : copied === "failed" ? "Copy failed" : "Copy email"}
          </button>
          <span className="visually-hidden" role="status">
            {copied === "copied" ? "Email address copied to clipboard" : copied === "failed" ? "Could not copy. Please select the address manually." : ""}
          </span>
        </div>

        <ul className="contact__channels" data-reveal style={cssVars({ "--reveal-delay": 3 })}>
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(c.download ? { download: "" } : {})}
              >
                <span className="contact__icon">{c.icon}</span>
                <span className="contact__channel-label mono">{c.label}</span>
                <span className="contact__channel-value">{c.value}</span>
                {c.external && <span className="visually-hidden"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <p className="contact__location mono" data-reveal>
          <FiMapPin aria-hidden="true" /> Based in {portfolio.location}
        </p>
      </div>
    </section>
  );
}
