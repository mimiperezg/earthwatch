import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StationForm from "../components/StationForm.jsx";
import { userShape } from "../propShapes.js";

export default function StationFormPage({ user }) {
  // only exists in the edit route
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [station, setStation] = useState(null);
  const [loadError, setLoadError] = useState("");

  // when editing load the station so the form starts to fill in
  useEffect(() => {
    if (!isEdit) return;
    const loadStation = async () => {
      try {
        const res = await fetch(`/api/stations/${id}`);
        if (!res.ok) {
          setLoadError("Failed to load station");
          return;
        }
        setStation(await res.json());
      } catch {
        // the server couldn't be reached at all
        setLoadError("Could not reach the server. Try again.");
      }
    };
    loadStation();
  }, [id, isEdit]);

  const handleSubmit = async (values) => {
    const method = isEdit ? "PUT" : "POST";
    const url = isEdit ? `/api/stations/${id}` : "/api/stations";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    navigate(`/stations/${data._id}`);
  };

  if (loadError) {
    return (
      <p className="error-message" role="alert">
        {loadError}
      </p>
    );
  }
  if (isEdit && !station) {
    return <p>Loading station...</p>;
  }
  if (isEdit && station.ownerId !== user?._id) {
    return <p>Only the station's owner can edit it.</p>;
  }
  return (
    <div>
      <h1>{isEdit ? "Edit Station" : "Create Station"}</h1>
      <StationForm
        initialValues={station}
        onSubmit={handleSubmit}
        onCancel={() => navigate(isEdit ? `/stations/${id}` : "/stations")}
        submitLabel={isEdit ? "Save Station" : "Add Station"}
      />
    </div>
  );
}

StationFormPage.propTypes = {
  user: userShape,
};
