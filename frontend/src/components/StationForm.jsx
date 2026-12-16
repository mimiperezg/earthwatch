import { useState } from "react";
import PropTypes from "prop-types";
import "./StationForm.css";

const EMPTY = {
  name: "",
  city: "",
  state: "",
  type: "",
  normalMin: "",
  normalMax: "",
};

// only the form's own fields. when editing, the station also has its
// readings, and sending those back made the request too big to save
const toFormValues = (station) =>
  Object.fromEntries(
    Object.keys(EMPTY).map((key) => [key, station?.[key] ?? EMPTY[key]])
  );

export default function StationForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel,
}) {
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // one change handler for every input using the input's name
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form className="station-form" onSubmit={handleSubmit}>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <label>
        Name
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="e.g. Boston Charles Station"
          required
        />
      </label>

      <label>
        City
        <input
          name="city"
          value={values.city}
          onChange={handleChange}
          placeholder="e.g. Boston"
          required
        />
      </label>

      <label>
        State
        <input
          name="state"
          value={values.state}
          onChange={handleChange}
          placeholder="e.g. MA"
          maxLength="2"
          required
        />
      </label>

      <label>
        Type
        <select
          name="type"
          value={values.type}
          onChange={handleChange}
          required
        >
          <option value="">Select a type</option>
          <option value="air_quality">Air Quality (AQI)</option>
          <option value="water_level">Water Level (m)</option>
          <option value="temperature">Temperature (°C)</option>
        </select>
      </label>

      <label>
        Normal min
        <input
          name="normalMin"
          type="number"
          value={values.normalMin}
          onChange={handleChange}
          placeholder="e.g. 0"
          required
        />
      </label>

      <label>
        Normal max
        <input
          name="normalMax"
          type="number"
          value={values.normalMax}
          onChange={handleChange}
          placeholder="e.g. 100"
          required
        />
      </label>

      <div className="station-form-actions">
        <button type="submit" className="btn" disabled={saving}>
          {submitLabel}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

StationForm.propTypes = {
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    type: PropTypes.string,
    normalMin: PropTypes.number,
    normalMax: PropTypes.number,
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  submitLabel: PropTypes.string.isRequired,
};
