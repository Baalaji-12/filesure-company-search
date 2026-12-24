import { Building2, CalendarDays, Hash, MapPin, Wallet } from "lucide-react";
import type { Company } from "../types";

function money(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export function CompanyCard({ company }: { company: Company }) {
  const active = company.status.toLowerCase() === "active";
  return (
    <article className="company-card">
      <div className="company-top">
        <div className="company-icon"><Building2 size={19} /></div>
        <span className={`status ${active ? "status-active" : "status-other"}`}>
          <span className="status-dot" />{company.status}
        </span>
      </div>
      <h3>{company.name}</h3>
      {company.old_name && <p className="old-name">Previously known as <strong>{company.old_name}</strong></p>}
      <div className="company-meta">
        <span><Hash size={14} />{company.company_number}</span>
        <span><MapPin size={14} />{company.state}</span>
        <span><CalendarDays size={14} />Incorporated {new Date(`${company.incorporated}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
        <span><Wallet size={14} />Paid-up capital {money(company.paid_up_capital_inr)}</span>
      </div>
    </article>
  );
}