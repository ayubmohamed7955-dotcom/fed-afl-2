import { useState } from "react";
import { api } from "../api";

const fields = [
  { name: "firstName", label: "Fornavn", required: true, max: 64 },
  { name: "lastName", label: "Efternavn", required: true, max: 32 },
  { name: "email", label: "Email", type: "email", required: true, max: 254 },
  { name: "password", label: "Password", type: "password", required: true, max: 60 },
  { name: "phoneNo", label: "Telefon", type: "tel", max: 12 },
  { name: "birthDate", label: "Fødselsdato", type: "date" },
  { name: "addressLine1", label: "Adresse", max: 64 },
  { name: "addressLine2", label: "Adresse (linje 2)", max: 64 },
  { name: "zip", label: "Postnummer", max: 9 },
  { name: "city", label: "By", max: 64 },
  { name: "country", label: "Land", max: 64 },
  { name: "nationality", label: "Nationalitet", max: 64 },
  { name: "height", label: "Højde (cm)", type: "number" },
  { name: "shoeSize", label: "Skostørrelse", type: "number" },
  { name: "hairColor", label: "Hårfarve", max: 32 },
  { name: "eyeColor", label: "Øjenfarve", max: 32 },
];

const emptyForm = Object.fromEntries(
  [...fields.map((f) => f.name), "comments"].map((n) => [n, ""])
);

export default function CreateModel() {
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

    const body = {
      ...form,
      birthDate: form.birthDate ? new Date(form.birthDate).toISOString() : null,
    };

    try {
      await api("/api/Models", { method: "POST", body });
      setMessage(`Modellen ${form.firstName} ${form.lastName} er oprettet.`);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h1>Opret ny model</h1>
      <form onSubmit={handleSubmit}>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}{f.required && " *"}
            <input
              name={f.name}
              type={f.type ?? "text"}
              value={form[f.name]}
              onChange={handleChange}
              required={f.required}
              maxLength={f.max}
            />
          </label>
        ))}
        <label>
          Kommentarer
          <textarea name="comments" value={form.comments} onChange={handleChange} />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button type="submit">Opret model</button>
      </form>
    </>
  );
}