// Del 3: api-kald til "mine jobs" og udgifter.
//
// Bygger på den fælles api()-helper fra person 1 (src/api.js), så token
// sendes med på samme måde i hele appen.
// Hvis mapperne flyttes ind i src/, skal importen rettes til "../api".
import { api } from "../src/api";

// For en model returnerer serveren kun modellens egne jobs.
// (For en manager returneres alle jobs.)
export function getMyJobs() {
  return api("/api/Jobs");
}

// Bruges af manageren til at vælge job på udgiftssiden.
export function getAllJobs() {
  return api("/api/Jobs");
}

// Bruges til at vise modellens navn ud for hver udgift.
export function getModels() {
  return api("/api/Models");
}

// Manager: alle udgifter. Vi filtrerer på job i klienten,
// fordi api'et ikke har et endpoint for udgifter pr. job.
export function getAllExpenses() {
  return api("/api/Expenses");
}

// Model: opret en udgift. modelId kommer fra login-tokenet.
export function createExpense({ modelId, jobId, date, text, amount }) {
  return api("/api/Expenses", {
    method: "POST",
    body: {
      modelId: Number(modelId),
      jobId: Number(jobId),
      date: new Date(date).toISOString(),
      text,
      amount: Number(amount),
    },
  });
}
