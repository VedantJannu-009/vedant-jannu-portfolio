import { RESUME_PATH, SITE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 {SITE.name}</span>
      <span>Console-first portfolio · Next.js</span>
      <span className="footer__exit">
        process exited with code 0 <strong>exit 0</strong>
      </span>
      <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
        resume ↗
      </a>
      <a href="#top">back to top ↑</a>
    </footer>
  );
}
