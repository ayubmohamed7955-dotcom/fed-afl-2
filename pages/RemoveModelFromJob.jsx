import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../src/api.js";

export default function RemoveModelFromJob() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [selectedModelId, setSelectedModelId] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api(`/api/Jobs/${jobId}`)
      .then(setJob)
      .catch((err) => setError(err.message));
  }, [jobId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      await api(`/api/Jobs/${jobId}/model/${selectedModelId}`, {
        method: "DELETE",
      });
      navigate("/jobs");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  if (!job) {
    return error ? (
      <p className="error">Kunne ikke hente job: {error}</p>
    ) : (
      <p>Henter job...</p>
    );
  }

  // Serveren tillader samme model flere gange på et job, så vis hver model kun én gang.
  const modelsOnJob = job.models.filter(
    (model, index, all) => all.findIndex((m) => m.modelId === model.modelId) === index
  );

  return (
    <section>
      <h1>Fjern model fra job</h1>
      <p>
        Job: <strong>{job.customer}</strong> – {job.location}
      </p>

      {modelsOnJob.length === 0 ? (
        <p>Der er ingen modeller på dette job.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Model
            <select
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              required
            >
              <option value="">Vælg en model</option>
              {modelsOnJob.map((model) => (
                <option key={model.modelId} value={model.modelId}>
                  {model.firstName} {model.lastName} ({model.email})
                </option>
              ))}
            </select>
          </label>

          {error && <p className="error">Kunne ikke fjerne model: {error}</p>}

          <button type="submit" disabled={saving || !selectedModelId}>
            {saving ? "Fjerner..." : "Fjern model"}
          </button>
        </form>
      )}

      <p>
        <Link to="/jobs">Tilbage til alle jobs</Link>
      </p>
    </section>
  );
}
