import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, ArrowUpRight, ShieldCheck, RotateCcw } from "lucide-react";
import companiesData from "./data/companies.json";
import { CompanyCard } from "./components/CompanyCard";
import { getFilterOptions, searchCompanies } from "./lib/search";
import type { Company } from "./types";
import "./styles.css";

const companies = companiesData as Company[];
const { states, statuses } = getFilterOptions(companies);

export default function App() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("All states");
  const [status, setStatus] = useState("All statuses");
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(20);

  const results = useMemo(
    () => searchCompanies(companies, query, state, status),
    [query, state, status]
  );
  const hasFilters = state !== "All states" || status !== "All statuses";
  const reset = () => { setQuery(""); setState("All states"); setStatus("All statuses"); setVisibleCount(20); };
  const onQueryChange = (value: string) => { setQuery(value.slice(0, 120)); setVisibleCount(20); };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="FileSure home">
            <span className="brand-mark"><span /><span /><span /><span /></span>
            <span className="brand-name">FILESURE</span><span className="brand-divider" />
            <span className="brand-section">Company search</span>
          </a>
          <div className="header-note"><ShieldCheck size={16} /> Company records directory</div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><span className="eyebrow-line" /> COMPANY LOOKUP</div>
          <h1>Find the right company.<br /><span>Even if you get the name wrong.</span></h1>
          <p className="hero-copy">Search company names, previous names or registration numbers across the directory.</p>

          <div className="search-panel">
            <div className="search-input-wrap">
              <Search size={21} className="search-icon" />
              <input
                aria-label="Search by company name or registration number"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); }}
                placeholder="Try a company name, old name or CIN..."
                maxLength={120}
              />
              {query && <button className="clear-search" onClick={() => onQueryChange("")} aria-label="Clear search"><X size={17} /></button>}
              <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
                <SlidersHorizontal size={17} /><span>Filters</span>{hasFilters && <i />}
              </button>
            </div>
            {showFilters && (
              <div className="filters">
                <label>State
                  <select value={state} onChange={(event) => { setState(event.target.value); setVisibleCount(20); }}>
                    <option>All states</option>{states.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>Company status
                  <select value={status} onChange={(event) => { setStatus(event.target.value); setVisibleCount(20); }}>
                    <option>All statuses</option>{statuses.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <button className="reset-button" onClick={reset}><RotateCcw size={14} /> Clear all</button>
              </div>
            )}
          </div>
          <div className="search-hints"><span>Search by</span><b>Company name</b><i /> <b>Previous name</b><i /> <b>Company number</b></div>
        </section>

        <section className="results-section">
          <div className="results-heading">
            <div>
              <div className="section-kicker">DIRECTORY RESULTS</div>
              <h2>{query || hasFilters ? "Matching companies" : "Explore company records"}</h2>
              <p>{query ? <>Results for <strong>“{query}”</strong></> : "Browse the company directory or start typing to find a record."}</p>
            </div>
            <div className="result-count"><strong>{results.length.toLocaleString("en-IN")}</strong><span>{results.length === 1 ? "company found" : "companies found"}</span></div>
          </div>

          {hasFilters && <div className="active-filters">{state !== "All states" && <span>{state}<button onClick={() => setState("All states")} aria-label="Remove state filter"><X size={12}/></button></span>}{status !== "All statuses" && <span>{status}<button onClick={() => setStatus("All statuses")} aria-label="Remove status filter"><X size={12}/></button></span>}</div>}

          {results.length > 0 ? (
            <>
              <div className="company-list">
                {results.slice(0, visibleCount).map((company, index) => (
                  <CompanyCard key={`${company.company_number}-${index}`} company={company} />
                ))}
              </div>
              {results.length > visibleCount && <button className="load-more" onClick={() => setVisibleCount((count) => count + 20)}>Load 20 more <ArrowUpRight size={16}/></button>}
              <div className="list-footnote">Showing {Math.min(visibleCount, results.length)} of {results.length.toLocaleString("en-IN")} matching records</div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><Search size={25}/></div>
              <h3>No matching companies found</h3>
              <p>Check the spelling, try fewer words, or search using the company registration number.</p>
              {(query || hasFilters) && <button onClick={reset}>Clear search and filters</button>}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand"><span className="brand-mark"><span /><span /><span /><span /></span><b>FILESURE</b></div>
          <span>Company search demonstration · Fictional dataset</span>
          <span>{companies.length.toLocaleString("en-IN")} records <i /> Built for clarity</span>
        </div>
      </footer>
    </div>
  );
}