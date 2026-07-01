import { site } from "@/lib/site";
import { Icon } from "./Icon";

const iconMap = {
  book: "book",
  "user-plus": "user-plus",
  users: "users",
  trophy: "trophy",
  teacher: "teacher",
  mail: "mail",
} as const;

export function QuickLinks() {
  return (
    <section className="container quick-links" aria-label="Quick links">
      {site.highlights.map((item) => (
        <a key={item.title} href={`#${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="quick-card">
          <span className="quick-card__icon">
            <Icon name={iconMap[item.icon as keyof typeof iconMap]} className="icon" />
          </span>
          <span className="quick-card__body">
            <strong>{item.title}</strong>
            <span>{item.description}</span>
          </span>
        </a>
      ))}
    </section>
  );
}
