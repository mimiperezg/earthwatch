import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userShape } from "../propShapes.js";
import "./StationsPage.css";
import { STATION_TYPE_LABELS } from "../StationTypes.js";

StationsPage.propTypes = {
  user: userShape,
};
const PAGE_SIZE = 20;

export default function StationsPage({ user }) {
  // data from the server
  const [stations, setStations] = useState([]);
  // null until the first answer arrives, so the page doesn't say "0 stations"
  const [total, setTotal] = useState(null);

  // filters and current page
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [state, setState] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  // useEffect shell
  useEffect(() => {
    // define the async function to load stations from the API
    const loadStations = async () => {
      // build type, state, query, page
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (type) params.set("type", type);
      if (state) params.set("state", state);
      params.set("page", page);

      try {
        // http response
        const res = await fetch(`/api/stations?${params}`);

        if (!res.ok) {
          setError("Could not load stations. Try again.");
          return;
        }

        // parse body
        const data = await res.json();
        // save it. triggers the re-render
        setStations(data.stations);
        setTotal(data.total);
        setError("");
      } catch {
        // the server couldn't be reached at all
        setError("Could not reach the server. Try again.");
      }
    };

    // debounce
    const timeout = setTimeout(loadStations, 300);
    return () => clearTimeout(timeout);
  }, [q, type, state, page]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div>
      {/* title on the left and the action on right */}
      <div className="stations-header">
        <h1>Stations</h1>
        {user && (
          <Link to="/stations/new" className="btn">
            + Add station
          </Link>
        )}
      </div>

      <p>
        <Link to="/stations/dashboard">View the Station Dashboard</Link> to see
        which stations have the most abnormal readings.
      </p>

      {user === null && (
        <p>
          <Link to="/login">Log in</Link> to add your own stations.
        </p>
      )}
      <div className="station-filters">
        <div className="filter">
          <label htmlFor="station-search">City</label>
          <input
            id="station-search"
            type="search"
            placeholder="search by city"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="filter">
          <label htmlFor="station-type">Type</label>
          <select
            id="station-type"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Types</option>
            <option value="air_quality">Air Quality</option>
            <option value="water_level">Water Level</option>
            <option value="temperature">Temperature</option>
          </select>
        </div>

        <div className="filter">
          <label htmlFor="station-state">State</label>
          <input
            id="station-state"
            type="text"
            placeholder="filter by state"
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <p className="stations-count">
        {total === null ? (
          !error && "Loading stations…"
        ) : (
          <>
            <span className="mono">{total}</span>{" "}
            {total === 1 ? "station" : "stations"} found
          </>
        )}
      </p>

      <table className="stations-table">
        <thead>
          <tr>
            <th>Station</th>
            <th>Location</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {stations.map((station) => (
            <tr key={station._id}>
              <td>
                <Link to={`/stations/${station._id}`}>{station.name}</Link>
              </td>
              <td>
                {station.city}, {station.state}
              </td>
              <td>{STATION_TYPE_LABELS[station.type]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="station-pagination">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        <span>
          Page <span className="mono">{page}</span> of{" "}
          <span className="mono">{Math.max(totalPages, 1)}</span>
        </span>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
