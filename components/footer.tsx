import type { Content } from "../content/types";
import { site } from "../content/site";
import { ArrowUp } from "./icons";

export function Footer({ f }: { f: Content["footer"] }) {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{f.built}</p>
        <a href="#top">
          {f.top}
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
