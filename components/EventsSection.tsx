import { site } from "@/lib/site";
import { Icon } from "./Icon";

export function EventsSection() {
  return (
    <section className="container events" id="news-events">
      <div className="section-head">
        <h3>Upcoming Events</h3>
        <a href="#news-events">View All Events</a>
      </div>

      <div className="events__grid">
        {site.events.map((event) => (
          <article key={`${event.title}-${event.day}`} className="event-card">
            <div className="event-card__date">
              <strong>{event.day}</strong>
              <span>{event.month}</span>
            </div>
            <div className="event-card__body">
              <h4>{event.title}</h4>
              <p><Icon name="calendar" className="icon icon--tiny" /> {event.time}</p>
              <p><Icon name="building" className="icon icon--tiny" /> {event.place}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
