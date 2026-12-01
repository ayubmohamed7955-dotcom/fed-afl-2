// Fælles formattering, så datoer og beløb ser ens ud på alle sider.

export function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  return isNaN(d) ? String(value) : d.toLocaleDateString("da-DK");
}

export function formatAmount(value) {
  const n = Number(value);
  if (isNaN(n)) return String(value ?? "");
  return n.toLocaleString("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " kr.";
}

export function fullName(person) {
  if (!person) return "";
  return `${person.firstName ?? ""} ${person.lastName ?? ""}`.trim();
}

export function jobLabel(job) {
  return `${job.customer} – ${job.location} (${formatDate(job.startDate)})`;
}

// Dato i formatet yyyy-mm-dd til <input type="date">
export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}
