import { Icon } from "./Icon";
import BreadCrumb from "@/components/BreadCrumb";

const heroBullets = ["Admissions Open 2025-26"];

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__media" aria-hidden="true" />
      <div className="hero__overlay" aria-hidden="true" />
      
      <div className="container hero__content">
        <div className="hero__copy">
          <div className="hero__badge">
            <Icon name="graduation" className="icon icon--tiny" />
            <span>{heroBullets[0]}</span>
          </div>

          <h1>
            Nurturing Minds.
            <span>Building Futures.</span>
          </h1>

          <p>
            Empowering students with quality education, strong values and skills for a brighter tomorrow.
          </p>

          <div className="hero__actions">
            <a href="#admissions" className="button button--hero button--gold">
              Apply Now
              <Icon name="arrow-right" className="icon icon--tiny" />
            </a>
            <a href="#downloads" className="button button--hero button--ghost">
              Download Prospectus
              <Icon name="download" className="icon icon--tiny" />
            </a>
            <a href="#contact" className="button button--hero button--ghost">
              Contact Us
              <Icon name="phone" className="icon icon--tiny" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__dots" aria-hidden="true">
        <span className="hero__dot is-active" />
        <span className="hero__dot" />
        <span className="hero__dot" />
      </div>
    </section>
  );
}
