import { useEffect, useState } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { apiFetch } from "../api.js";
import { userShape } from "../propShapes.js";
import ReadingTable from "../components/ReadingTable.jsx";
import ReadingForm from "../components/ReadingForm.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { STATION_TYPE_LABELS } from "../StationTypes.js";
import { formatReadingDate, daysAgo } from "../stationFormat.js";
import "./StationDetailPage.css";

// the server's message, or a plain one when the server can't be reached
const errorText = (err) =>
  err.status ? err.message : "Could not reach the server. Try again.";

export default function StationDetailPage({ user }) {
  // reads the id part of the URL
  const { id } = useParams();
  const [station, setStation] = useState(null);
  const [error, setError] = useState(null);
  // a failed delete. shown on the page, so the station stays on screen
  const [actionError, setActionError] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const fromDashboard = location.state?.from === "dashboard";
  const [editingReading, setEditingReading] = useState(null);
  const [readingToDelete, setReadingToDelete] = useState(null);
  const [deletingReading, setDeletingReading] = useState(false);

  useEffect(() => {
    const loadStation = async () => {
      try {
        const res = await fetch(`/api/stations/${id}`);
        // station wasnt found
        if (res.status === 404) {
          setError("Station not found");
          return;
        }
        // other error
        if (!res.ok) {
          setError("Failed to fetch station");
          return;
        }

        const data = await res.json();
        setStation(data);
      } catch {
        // the server couldn't be reached at all
        setError("Could not reach the server. Try again.");
      }
    };

    loadStation();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    setActionError(null);
    try {
      await apiFetch(`/stations/${id}`, { method: "DELETE" });
      navigate("/stations");
    } catch (err) {
      // also runs when the request never reaches the server, so the dialog
      // doesn't stay locked on "Working…"
      setActionError(errorText(err));
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  const handleAddReading = async (values) => {
    const res = await fetch(`/api/stations/${id}/readings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Could not add reading");
    }
    // add the new reading to the page without reloading everything
    setStation({ ...station, readings: [...station.readings, data] });
  };

  const handleUpdateReading = async (values) => {
    const res = await fetch(
      `/api/stations/${id}/readings/${editingReading._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      }
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Could not update reading");
    }
    // swap the edited reading into the list
    setStation({
      ...station,
      readings: station.readings.map((r) => (r._id === data._id ? data : r)),
    });
    setEditingReading(null);
  };

  const handleDeleteReading = async () => {
    setDeletingReading(true);
    setActionError(null);
    try {
      await apiFetch(`/stations/${id}/readings/${readingToDelete._id}`, {
        method: "DELETE",
      });
      // remove the deleted reading from the list
      setStation({
        ...station,
        readings: station.readings.filter((r) => r._id !== readingToDelete._id),
      });
      // the edit form can't save a reading that is gone
      if (editingReading?._id === readingToDelete._id) setEditingReading(null);
    } catch (err) {
      setActionError(errorText(err));
    }
    setDeletingReading(false);
    setReadingToDelete(null);
  };

  // station wasnt found. show message and a way back for user
  if (error) {
    return (
      <div>
        <p className="error-message" role="alert">
          {error}
        </p>
        <Link to="/stations">Back to Stations</Link>
      </div>
    );
  }

  // station is still null hasnt been fetched
  if (!station) {
    return <div>Loading...</div>;
  }

  // does the viewer own this station
  const isOwner = user && station.ownerId === user._id;

  // the newest reading or null if the station has none
  const latestReading = station.readings.reduce(
    (latest, reading) =>
      !latest || new Date(reading.date) > new Date(latest.date)
        ? reading
        : latest,
    null
  );

  // show the station
  return (
    <div>
      <Link
        to={fromDashboard ? "/stations/dashboard" : "/stations"}
        className="back-link"
      >
        {fromDashboard ? "Back to Station Dashboard" : "Back to Stations"}
      </Link>

      {/* name on the left, owner actions on the right. they are on same line */}
      <div className="station-header">
        <div>
          <h1>{station.name}</h1>
          <p className="station-meta">
            {station.city}, {station.state}
          </p>
        </div>

        {isOwner && (
          <div className="station-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate(`/stations/${station._id}/edit`)}
            >
              Edit station
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setConfirmOpen(true)}
            >
              Delete station
            </button>
          </div>
        )}
      </div>

      {actionError && (
        <p className="error-message" role="alert">
          {actionError}
        </p>
      )}

      {/* key facts have small gray label above each value */}
      <div className="station-facts">
        <div>
          <p className="fact-label">Type</p>
          <p>{STATION_TYPE_LABELS[station.type]}</p>
        </div>
        <div>
          <p className="fact-label">Normal range</p>
          <p className="mono">
            {station.normalMin} to {station.normalMax} {station.unit}
          </p>
        </div>
        <div>
          <p className="fact-label">Last reading</p>
          <p>
            {latestReading ? (
              <>
                <span className="mono">
                  {formatReadingDate(latestReading.date)}
                </span>{" "}
                ({daysAgo(latestReading.date)})
              </>
            ) : (
              "No readings yet"
            )}
          </p>
        </div>
      </div>

      {user && !isOwner && (
        <p className="muted">
          Only the station&apos;s owner can add or change readings.
        </p>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this station?"
        message={`"${station.name}" and all of its readings will be permanently deleted.`}
        confirmLabel="Delete"
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />

      <div className="station-readings">
        <h2>Readings ({station.readings.length})</h2>
        {isOwner && editingReading && (
          <>
            <h3>Edit reading</h3>
            <ReadingForm
              key={editingReading._id}
              initialValues={{
                value: editingReading.value,
                date: editingReading.date.slice(0, 10),
                notes: editingReading.notes,
              }}
              onSubmit={handleUpdateReading}
              onCancel={() => setEditingReading(null)}
              submitLabel="Save reading"
              autoFocus
            />
          </>
        )}

        {isOwner && !editingReading && (
          <>
            <h3>Add a reading</h3>
            <ReadingForm
              onSubmit={handleAddReading}
              submitLabel="Add reading"
            />
          </>
        )}

        <ReadingTable
          readings={station.readings}
          normalMin={station.normalMin}
          normalMax={station.normalMax}
          unit={station.unit}
          canEdit={Boolean(isOwner)}
          onEdit={setEditingReading}
          onDelete={setReadingToDelete}
        />
      </div>

      <ConfirmDialog
        open={Boolean(readingToDelete)}
        title="Delete this reading?"
        message="This reading will be permanently deleted."
        confirmLabel="Delete"
        busy={deletingReading}
        onConfirm={handleDeleteReading}
        onCancel={() => setReadingToDelete(null)}
      />
    </div>
  );
}

StationDetailPage.propTypes = {
  user: userShape,
};
