import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import TypeBadge from "./TypeBadge.jsx";
import SeverityBadge from "./SeverityBadge.jsx";
import { formatDate } from "../format.js";
import { eventShape } from "../propShapes.js";
import "./EventCard.css";

const MAX_PREVIEW = 160;

export default function EventCard({ event, severityLabels }) {
  // the detail page uses this to go back to the same filtered list
  const { search } = useLocation();
  const preview =
    event.description.length > MAX_PREVIEW
      ? `${event.description.slice(0, MAX_PREVIEW).trimEnd()}…`
      : event.description;

  return (
    <article className="event-card">
      <div className="event-card-badges">
        <TypeBadge type={event.type} />
        <SeverityBadge
          level={event.severity}
          label={severityLabels[event.severity - 1]}
        />
      </div>
      <h2 className="event-card-title">
        <Link to={`/events/${event._id}`} state={{ eventsSearch: search }}>
          {event.title}
        </Link>
      </h2>
      <p className="event-card-meta">
        <time className="mono" dateTime={event.date.slice(0, 10)}>
          {formatDate(event.date)}
        </time>
        {" · "}
        {event.location}
        <span className="muted"> ({event.region})</span>
      </p>
      {preview && <p className="event-card-description">{preview}</p>}
      {/* usability study: participants weren't sure the cards opened */}
      <span className="event-card-more" aria-hidden="true">
        View details →
      </span>
    </article>
  );
}

EventCard.propTypes = {
  event: eventShape.isRequired,
  severityLabels: PropTypes.arrayOf(PropTypes.string).isRequired,
};
