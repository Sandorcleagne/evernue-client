import { input } from "@/lib/ui";

export function Field({ label, name, className = "", ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block flex-1 basis-56 ${className}`} htmlFor={name}>
      <span className="mb-1.5 block text-[13px] font-semibold">{label}</span>
      <input id={name} name={name} className={input} {...rest} />
    </label>
  );
}

export function Notice({ children, tone = "warn" }: { children?: React.ReactNode; tone?: "warn" | "ok" }) {
  if (!children) return null;
  return (
    <p role="status" className={`mt-4 rounded-xl p-3 text-[13px] leading-relaxed ${tone === "ok" ? "bg-parchment text-forest" : "bg-sand text-bronze"}`}>{children}</p>
  );
}
