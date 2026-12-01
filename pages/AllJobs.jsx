import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../src/api.js";

function formatDate(isoString) {
  return new Date(isoString).toLocaleString("da-DK", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export default function AllJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/Jobs")
      .then((data) => setJobs(data ?? []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Henter jobs...</p>;
  if (error) return <p className="error">Kunne ikke hente jobs: {error}</p>;

  return (
    <section>
      <h1>Alle jobs</h1>
      <p>
        <Link to="/jobs/new">+ Opret nyt job</Link>
      </p>

      {jobs.length === 0 ? (
        <p>Der er ingen jobs endnu.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Kunde</th>
              <th>Start</th>
              <th>Dage</th>
              <th>Sted</th>
              <th>Modeller</th>
              <th>Handlinger</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.jobId}>
                <td>{job.customer}</td>
                <td>{formatDate(job.startDate)}</td>
                <td>{job.days}</td>
                <td>{job.location}</td>
                <td>
                  {job.models.length > 0
                    ? job.models
                        .map((m) => `${m.firstName} ${m.lastName}`)
                        .join(", ")
                    : "Ingen"}
                </td>
                <td>
                  <Link to={`/jobs/${job.jobId}/add-model`}>Tilføj model</Link>
                  {" | "}
                  <Link to={`/jobs/${job.jobId}/remove-model`}>Fjern model</Link>
                  {" | "}
                  <Link to={`/jobs/expenses?jobId=${job.jobId}`}>Udgifter</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
