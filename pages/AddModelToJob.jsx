import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../src/api.js";

export default function AddModelToJob() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [models, setModels] = useState([]);
  const [selectedModelId, setSelectedModelId] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([api(`/api/Jobs/${jobId}`), api("/api/Models")])
      .then(([jobData, modelData]) => {
        setJob(jobData);
        setModels(modelData ?? []);
      })
      .catch((err) => setError(err.message));
  }, [jobId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      await api(`/api/Jobs/${jobId}/model/${selectedModelId}`, {
        method: "POST",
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

  // Vis kun modeller, som ikke allerede er på jobbet.
  const availableModels = models.filter(
    (model) => !job.models.some((m) => m.modelId === model.modelId)
  );

  return (
    <section>
      <h1>Tilføj model til job</h1>
      <p>
        Job: <strong>{job.customer}</strong> – {job.location}
      </p>

      {availableModels.length === 0 ? (
        <p>Alle modeller er allerede tilføjet til dette job.</p>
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
              {availableModels.map((model) => (
                <option key={model.modelId} value={model.modelId}>
                  {model.firstName} {model.lastName} ({model.email})
                </option>
              ))}
            </select>
          </label>

          {error && <p className="error">Kunne ikke tilføje model: {error}</p>}

          <button type="submit" disabled={saving || !selectedModelId}>
            {saving ? "Tilføjer..." : "Tilføj model"}
          </button>
        </form>
      )}

      <p>
        <Link to="/jobs">Tilbage til alle jobs</Link>
      </p>
    </section>
  );
}
