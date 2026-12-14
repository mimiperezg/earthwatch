import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div>
      <h1>EarthWatch</h1>
      <p>
        EarthWatch gives you one place to record and explore natural events and
        to track environmental monitoring stations over time. Browse wildfires,
        floods, earthquakes, and storms, or follow air quality, water level, and
        temperature readings to see how conditions change.
      </p>
      <p>Anyone can browse. Sign up to log your own events and stations.</p>
      {/* two groups so users see what each half of the app is for */}
      <div className="home-group">
        <h2>Natural events</h2>
        <p className="muted">
          Wildfires, floods, earthquakes, storms, and volcanic eruptions around
          the world.
        </p>
        <ul className="home-sections">
          <li>
            <h3>
              <Link to="/events">Events</Link>
            </h3>
            <p>
              Search events by location, type, severity, and date, and log the
              ones you see.
            </p>
          </li>
          <li>
            <h3>
              <Link to="/events/summary">Event Summary</Link>
            </h3>
            <p>
              See which events are most common, when in the year they happen,
              and where.
            </p>
          </li>
        </ul>
      </div>

      <div className="home-group">
        <h2>Monitoring stations</h2>
        {/* usability study: participants didn't know where to find current conditions */}
        <p className="muted">
          Current conditions from air quality, water level, and temperature
          stations.
        </p>
        <ul className="home-sections">
          <li>
            <h3>
              <Link to="/stations">Stations</Link>
            </h3>
            <p>
              Search stations by city and see each station&apos;s latest
              readings.
            </p>
          </li>
          <li>
            <h3>
              <Link to="/stations/dashboard">Station Dashboard</Link>
            </h3>
            <p>
              See which stations had the most out-of-range readings in the past
              week or month.
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}

HomePage.propTypes = {};
