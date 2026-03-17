import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Field({ label, error, children }) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function TextField({ label, error, textarea, ...props }) {
  return (
    <Field label={label} error={error}>
      {textarea ? (
        <Textarea {...props} className="bg-background border-border resize-none" rows={3} />
      ) : (
        <Input {...props} className="bg-background border-border" />
      )}
    </Field>
  );
}

export function SelectField({ label, error, options, ...props }) {
  return (
    <Field label={label} error={error}>
      <select
        {...props}
        className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </Field>
  );
}
