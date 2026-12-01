// User story: En model kan se en liste med sine egne jobs.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyJobs } from "../services/expenseService";
import { Card, EmptyState, Loading, Message, PageHeader } from "../components/ui";
import { formatDate, fullName } from "../components/ui/format";

export default function MyJobs() {
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyJobs()
      .then((data) => setJobs(sortByStart(data ?? [])))
      .catch((err) => setError("Kunne ikke hente dine jobs: " + err.message));
  }, []);

  return (
    <>
      <PageHeader
        title="Mine jobs"
        subtitle={jobs ? `${jobs.length} job${jobs.length === 1 ? "" : "s"}` : undefined}
      />
      <Message error={error} />
      {jobs === null && !error && <Loading />}
      {jobs?.length === 0 && <EmptyState>Du er ikke tilknyttet nogen jobs endnu.</EmptyState>}

      <div className="job-grid">
        {jobs?.map((job) => (
          <Card key={job.jobId} className="job-card">
            <div className="job-card-head">
              <h3>{job.customer}</h3>
              <span className="ui-tag">{job.days} dag{Number(job.days) === 1 ? "" : "e"}</span>
            </div>
            <dl className="job-facts">
              <dt>Lokation</dt>
              <dd>{job.location}</dd>
              <dt>Start</dt>
              <dd>{formatDate(job.startDate)}</dd>
              {job.comments && (
                <>
                  <dt>Kommentar</dt>
                  <dd>{job.comments}</dd>
                </>
              )}
              {job.models?.length > 0 && (
                <>
                  <dt>Modeller</dt>
                  <dd>{job.models.map(fullName).join(", ")}</dd>
                </>
              )}
            </dl>
            <Link className="ui-link" to={`/expenses/new?jobId=${job.jobId}`}>
              + Tilføj udgift
            </Link>
          </Card>
        ))}
      </div>
    </>
  );
}

function sortByStart(jobs) {
  return [...jobs].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
}
