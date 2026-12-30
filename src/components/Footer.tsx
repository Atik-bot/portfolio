import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import portfolio from "../data/portfolio";
import { navItems } from "../data/navigation";
import Wordmark from "./Wordmark";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__id">
            <Wordmark size={36} />
            <p>
              <strong>{portfolio.name}</strong>
              <span>
                {portfolio.role} · {portfolio.location}
              </span>
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="footer__nav">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a className="link" href={`#${item.id}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="footer__social" aria-label="Elsewhere">
            <li>
              <a href={portfolio.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                <FiGithub aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                <FiLinkedin aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${portfolio.email}`} aria-label={`Email ${portfolio.email}`}>
                <FiMail aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__bottom mono">
          <p>© {new Date().getFullYear()} {portfolio.name}</p>
          <p className="footer__built">Designed &amp; built in Dhaka · React + TypeScript</p>
          <a className="footer__top-link" href="#top">
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
