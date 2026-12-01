import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../src/api.js";

const emptyForm = {
  customer: "",
  startDate: "",
  days: 1,
  location: "",
  comments: "",
};

export default function CreateJob() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      await api("/api/Jobs", {
        method: "POST",
        body: {
          ...form,
          startDate: new Date(form.startDate).toISOString(),
          days: Number(form.days),
        },
      });
      navigate("/jobs");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <section>
      <h1>Opret nyt job</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Kunde
          <input
            name="customer"
            value={form.customer}
            onChange={handleChange}
            maxLength={64}
            required
          />
        </label>

        <label>
          Startdato og tid
          <input
            type="datetime-local"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Antal dage
          <input
            type="number"
            name="days"
            value={form.days}
            onChange={handleChange}
            min={1}
            required
          />
        </label>

        <label>
          Sted
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            maxLength={128}
            required
          />
        </label>

        <label>
          Kommentarer
          <textarea
            name="comments"
            value={form.comments}
            onChange={handleChange}
            maxLength={2000}
          />
        </label>

        {error && <p className="error">Kunne ikke oprette job: {error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Opretter..." : "Opret job"}
        </button>{" "}
        <Link to="/jobs">Annuller</Link>
      </form>
    </section>
  );
}
