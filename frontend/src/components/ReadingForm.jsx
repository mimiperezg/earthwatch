import { useState } from "react";
import PropTypes from "prop-types";
import "./ReadingForm.css";

const EMPTY = { value: "", date: "", notes: "" };

// works the same as StationForm but for the readings
export default function ReadingForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel,
  autoFocus,
}) {
  const [values, setValues] = useState({ ...EMPTY, ...initialValues });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSubmit(values);
      // clear the form so the next reading starts empty
      setValues({ ...EMPTY, ...initialValues });
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  };

  return (
    <form className="reading-form" onSubmit={handleSubmit}>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <label>
        Value
        <input
          type="number"
          step="any"
          name="value"
          value={values.value}
          onChange={handleChange}
          placeholder="e.g. 42.5"
          // the edit form opens above the table, so Edit on a low row moves
          // the focus (and the scroll position) up to it
          autoFocus={autoFocus}
          required
        />
      </label>

      <label>
        Date
        <input
          type="date"
          name="date"
          value={values.date}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Notes
        <input
          name="notes"
          value={values.notes}
          onChange={handleChange}
          placeholder="e.g. smoke from nearby fire"
        />
      </label>

      <div className="reading-form-actions">
        <button type="submit" className="btn" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

ReadingForm.propTypes = {
  initialValues: PropTypes.shape({
    value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    date: PropTypes.string,
    notes: PropTypes.string,
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  submitLabel: PropTypes.string.isRequired,
  autoFocus: PropTypes.bool,
};
