import { useState } from "react";
import { api } from "../api";

const emptyForm = { firstName: "", lastName: "", email: "", password: "" };

export default function CreateManager() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api("/api/Managers", { method: "POST", body: form });
      setMessage(`Manageren ${form.firstName} ${form.lastName} er oprettet.`);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h1>Opret ny manager</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Fornavn
          <input name="firstName" value={form.firstName} onChange={handleChange} required />
        </label>
        <label>
          Efternavn
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button type="submit">Opret manager</button>
      </form>
    </>
  );
}