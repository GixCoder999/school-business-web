import { site } from "@/lib/site";
import { Icon } from "./Icon";

const iconMap = {
  calendar: "calendar",
  students: "students",
  graduation: "graduation",
  building: "building",
} as const;

export function AboutStats() {
  return (
    <section className="about container flex items-center" id="about-us">
      <div className="about__intro">
        <p className="eyebrow">WELCOME TO THE LEGENDS</p>
        <h2>A Place Where Excellence Meets Opportunity</h2>
        <p>
          At The LEGENDS School, we believe in holistic development of every child.
          Our innovative teaching, modern infrastructure and caring environment inspire students to
          achieve their highest potential and become responsible global citizens.
        </p>
        <a href="#about-us" className="button button--hero button--navy button--small">
          Read More About Us
          <Icon name="arrow-right" className="icon icon--tiny" />
        </a>
      </div>

      <div className="about__stats">
        {site.stats.map((stat) => (
          <article key={stat.label} className="stat">
            <Icon name={iconMap[stat.icon as keyof typeof iconMap]} className="icon icon--stat" />
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
