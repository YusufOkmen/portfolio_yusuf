import type { Content } from "../content/types";
import { site } from "../content/site";
import { Nav } from "./nav";
import { Hero } from "./hero";
import { Marquee } from "./marquee";
import { About } from "./about";
import { Projects } from "./projects";
import { Experience } from "./experience";
import { Skills } from "./skills";
import { Contact } from "./contact";
import { Footer } from "./footer";
import { CvDialog } from "./cv-dialog";
import { Effects } from "./effects";

export function Portfolio({ c }: { c: Content }) {
  return (
    <>
      <a className="skip" href="#main">
        {c.ui.skip}
      </a>
      <div className="fx" aria-hidden="true">
        <div className="fx-dots" />
        <div className="fx-spot" />
        <div className="fx-noise" />
      </div>
      <Nav nav={c.nav} ui={c.ui} email={site.email} />
      <main id="main" tabIndex={-1}>
        <Hero c={c} />
        <Marquee m={c.marquee} />
        <About a={c.about} locale={c.locale} />
        <Projects p={c.projects} />
        <Experience e={c.experience} />
        <Skills s={c.skills} />
        <Contact k={c.contact} cv={c.cv} lang={c.lang} email={site.email} locale={c.locale} />
      </main>
      <Footer f={c.footer} />
      <CvDialog cv={c.cv} />
      <Effects />
    </>
  );
}
