// User story: En manager kan se en liste af udgifter for et valgt job.
// Jobbet kan vælges i dropdown, eller sendes med i url'en: /jobs/expenses?jobId=3
// (så person 2 kan linke hertil fra listen over jobs).
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getAllExpenses, getAllJobs, getModels } from "../services/expenseService";
import { Card, EmptyState, Field, Loading, Message, PageHeader, Table } from "../components/ui";
import { formatAmount, formatDate, fullName, jobLabel } from "../components/ui/format";

export default function JobExpenses() {
  const [params, setParams] = useSearchParams();
  const jobId = params.get("jobId") ?? "";
  const [jobs, setJobs] = useState([]);
  const [models, setModels] = useState([]);
  const [expenses, setExpenses] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getAllJobs(), getAllExpenses(), getModels()])
      .then(([j, e, m]) => {
        setJobs(j ?? []);
        setExpenses(e ?? []);
        setModels(m ?? []);
      })
      .catch((err) => setError("Kunne ikke hente data: " + err.message));
  }, []);

  const jobExpenses = useMemo(
    () =>
      (expenses ?? [])
        .filter((x) => String(x.jobId) === jobId)
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [expenses, jobId]
  );

  const total = jobExpenses.reduce((sum, x) => sum + Number(x.amount || 0), 0);

  const modelName = (id) => {
    const m = models.find((m) => String(m.modelId) === String(id));
    return m ? fullName(m) : `Model #${id}`;
  };

  // Sum pr. model, så manageren hurtigt kan se hvem der har brugt hvad.
  const perModel = Object.entries(
    jobExpenses.reduce((acc, x) => {
      acc[x.modelId] = (acc[x.modelId] ?? 0) + Number(x.amount || 0);
      return acc;
    }, {})
  );

  const columns = [
    { key: "date", header: "Dato", render: (x) => formatDate(x.date) },
    { key: "model", header: "Model", render: (x) => modelName(x.modelId) },
    { key: "text", header: "Beskrivelse" },
    { key: "amount", header: "Beløb", align: "right", render: (x) => formatAmount(x.amount) },
  ];

  return (
    <>
      <PageHeader title="Udgifter for et job" subtitle="Vælg et job for at se modellernes udgifter" />
      <Card>
        <Field
          label="Job"
          as="select"
          value={jobId}
          onChange={(e) => setParams(e.target.value ? { jobId: e.target.value } : {})}
        >
          <option value="">Vælg job…</option>
          {jobs.map((j) => (
            <option key={j.jobId} value={j.jobId}>{jobLabel(j)}</option>
          ))}
        </Field>

        <Message error={error} />
        {expenses === null && !error && <Loading />}

        {jobId && expenses !== null && (
          jobExpenses.length === 0 ? (
            <EmptyState>Der er ingen udgifter på dette job endnu.</EmptyState>
          ) : (
            <>
              <Table
                columns={columns}
                rows={jobExpenses}
                rowKey={(x) => x.expenseId}
                footer={
                  <tr>
                    <td colSpan={3}>I alt ({jobExpenses.length} udgifter)</td>
                    <td className="ui-right">{formatAmount(total)}</td>
                  </tr>
                }
              />
              {perModel.length > 1 && (
                <div className="ui-summary">
                  {perModel.map(([id, sum]) => (
                    <span key={id} className="ui-tag">{modelName(id)}: {formatAmount(sum)}</span>
                  ))}
                </div>
              )}
            </>
          )
        )}
      </Card>
    </>
  );
}
