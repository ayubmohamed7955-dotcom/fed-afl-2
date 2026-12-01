// Fælles UI-komponenter. Kan bruges af alle tre dele, så siderne ser ens ud.
// Styling ligger i src/styles/ui.css og hentes her, så den gælder for hele appen.
import "../../styles/ui.css";

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="ui-page-header">
      <div>
        <h2>{title}</h2>
        {subtitle && <p className="ui-muted">{subtitle}</p>}
      </div>
      {actions && <div className="ui-actions">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag className={`ui-card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function Button({ variant = "primary", className = "", ...rest }) {
  return <button className={`ui-btn ui-btn-${variant} ${className}`} {...rest} />;
}

// Label + felt. Brug `as="select"` eller `as="textarea"` til andre felttyper.
export function Field({ label, required, as: Tag = "input", className = "", children, ...rest }) {
  return (
    <label className={`ui-field ${className}`}>
      <span>
        {label}
        {required && <span className="ui-required"> *</span>}
      </span>
      <Tag required={required} {...rest}>
        {children}
      </Tag>
    </label>
  );
}

export function Message({ error, success }) {
  if (error) return <p className="ui-msg ui-msg-error" role="alert">{error}</p>;
  if (success) return <p className="ui-msg ui-msg-success" role="status">{success}</p>;
  return null;
}

export function Loading({ text = "Henter…" }) {
  return <p className="ui-muted">{text}</p>;
}

export function EmptyState({ children }) {
  return <p className="ui-empty">{children}</p>;
}

// Simpel tabel. columns: [{ key, header, render?, align? }]
export function Table({ columns, rows, rowKey, footer }) {
  return (
    <div className="ui-table-wrap">
      <table className="ui-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} className={c.align === "right" ? "ui-right" : ""}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((c) => (
                <td key={c.key} className={c.align === "right" ? "ui-right" : ""}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {footer && <tfoot>{footer}</tfoot>}
      </table>
    </div>
  );
}
