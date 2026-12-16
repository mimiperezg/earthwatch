import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./StationDashboardPage.css";
import { STATION_TYPE_LABELS } from "../StationTypes";

export default function StationDashboardPage() {
  const [range, setRange] = useState("week");
  const [type, setType] = useState("");
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `/api/stations/dashboard?range=${range}&type=${type}`
        );
        if (!res.ok) {
          setError("Could not load the dashboard.");
          setLoading(false);
          return;
        }
        const data = await res.json();
        setStations(data.stations);
        setLoading(false);
      } catch {
        // the server couldn't be reached at all
        setError("Could not reach the server. Try again.");
        setLoading(false);
      }
    };
    loadDashboard();
  }, [range, type]);

  return (
    <div>
      <h1>Station Dashboard</h1>
      <p>
        Stations with the most out-of-range readings. These are the areas that
        may need attention.
      </p>

      <div className="dashboard-controls">
        <div className="dashboard-range">
          <button
            type="button"
            className={range === "week" ? "btn" : "btn btn-secondary"}
            aria-pressed={range === "week"}
            onClick={() => setRange("week")}
          >
            Past week
          </button>
          <button
            type="button"
            className={range === "month" ? "btn" : "btn btn-secondary"}
            aria-pressed={range === "month"}
            onClick={() => setRange("month")}
          >
            Past month
          </button>
        </div>

        <div className="dashboard-type">
          <label htmlFor="dashboard-type">Type</label>
          <select
            id="dashboard-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="air_quality">Air Quality</option>
            <option value="water_level">Water Level</option>
            <option value="temperature">Temperature</option>
          </select>
        </div>
      </div>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      {loading && <p>Loading...</p>}

      {!loading && !error && stations.length === 0 && (
        <p>No out-of-range readings in this period.</p>
      )}

      {!loading && !error && stations.length > 0 && (
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Station</th>
              <th>Location</th>
              <th>Type</th>
              <th className="number">Out-of-range readings</th>
            </tr>
          </thead>
          <tbody>
            {stations.map((station, index) => (
              <tr key={station._id}>
                <td className="mono muted">{index + 1}</td>
                <td>
                  <Link
                    to={`/stations/${station._id}`}
                    state={{ from: "dashboard" }}
                  >
                    {station.name}
                  </Link>
                </td>
                <td>
                  {station.city}, {station.state}
                </td>
                <td>{STATION_TYPE_LABELS[station.type]}</td>
                <td className="mono number">{station.outOfRangeCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

StationDashboardPage.propTypes = {};
