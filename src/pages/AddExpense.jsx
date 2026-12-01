// User story: En model kan tilføje en udgift til et job.
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { createExpense, getMyJobs } from "../services/expenseService";
import { Button, Card, Field, Message, PageHeader } from "../components/ui";
import { formatAmount, jobLabel, todayIso } from "../components/ui/format";

export default function AddExpense() {
  const { user } = useAuth();
  const { id: routeJobId } = useParams();
  const [params] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    jobId: routeJobId ?? params.get("jobId") ?? "",
    date: todayIso(),
    text: "",
    amount: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getMyJobs()
      .then((data) => setJobs(data ?? []))
      .catch((err) => setError("Kunne ikke hente dine jobs: " + err.message));
  }, []);

  const update = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user?.modelId) {
      setError("Dit model-id blev ikke fundet i login-tokenet. Log ud og ind igen.");
      return;
    }
    if (Number(form.amount) <= 0) {
      setError("Beløbet skal være større end 0.");
      return;
    }

    setBusy(true);
    try {
      await createExpense({ modelId: user.modelId, ...form });
      const job = jobs.find((j) => String(j.jobId) === String(form.jobId));
      setSuccess(`Udgift på ${formatAmount(form.amount)} er tilføjet til jobbet hos ${job?.customer ?? "kunden"}.`);
      setForm({ ...form, text: "", amount: "" });
    } catch (err) {
      setError("Kunne ikke tilføje udgiften: " + err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Tilføj udgift" subtitle="Registrér en udgift på et af dine jobs" />
      <Card as="form" className="ui-form" onSubmit={handleSubmit}>
        <Field label="Job" required as="select" className="ui-span-2" value={form.jobId} onChange={update("jobId")}>
          <option value="">Vælg et af dine jobs…</option>
          {jobs.map((j) => (
            <option key={j.jobId} value={j.jobId}>{jobLabel(j)}</option>
          ))}
        </Field>
        <Field label="Dato" required type="date" value={form.date} onChange={update("date")} />
        <Field
          label="Beløb (kr.)"
          required
          type="number"
          step="0.01"
          min="0.01"
          value={form.amount}
          onChange={update("amount")}
        />
        <Field
          label="Beskrivelse"
          required
          className="ui-span-2"
          placeholder="Fx togbillet, hotel, frokost"
          value={form.text}
          onChange={update("text")}
        />
        <div className="ui-span-2">
          <Message error={error} success={success} />
          <Button type="submit" disabled={busy}>{busy ? "Gemmer…" : "Tilføj udgift"}</Button>
        </div>
      </Card>
    </>
  );
}
