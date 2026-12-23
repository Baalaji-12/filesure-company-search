import Fuse from "fuse.js";
import type { IFuseOptions } from "fuse.js";
import type { Company } from "../types";

const fuseOptions: IFuseOptions<Company> = {
  includeScore: true,
  threshold: 0.38,
  ignoreLocation: true,
  minMatchCharLength: 2,
  shouldSort: true,
  keys: [
    { name: "name", weight: 0.48 },
    { name: "old_name", weight: 0.28 },
    { name: "company_number", weight: 0.20 },
    { name: "state", weight: 0.04 }
  ]
};

export function normalize(value: string): string {
  return value.toLocaleLowerCase().normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

export function searchCompanies(
  companies: Company[],
  query: string,
  state = "All states",
  status = "All statuses"
): Company[] {
  const safeQuery = query.slice(0, 120);
  const normalizedQuery = normalize(safeQuery);
  let matches: Company[];

  if (!safeQuery.trim()) {
    matches = companies;
  } else if (!normalizedQuery) {
    matches = [];
  } else {
    const normalized = companies.map((company) => ({
      company,
      current: normalize(company.name),
      previous: normalize(company.old_name ?? ""),
      number: normalize(company.company_number)
    }));

    // Exact and substring matches are ranked ahead of typo-tolerant matches.
    const direct = normalized
      .map((entry) => {
        const { current, previous, number } = entry;
        const exact = current === normalizedQuery || previous === normalizedQuery || number === normalizedQuery;
        const prefix = current.startsWith(normalizedQuery) || previous.startsWith(normalizedQuery) || number.startsWith(normalizedQuery);
        const contains = current.includes(normalizedQuery) || previous.includes(normalizedQuery) || number.includes(normalizedQuery);
        return { ...entry, rank: exact ? 0 : prefix ? 1 : contains ? 2 : 99 };
      })
      .filter((entry) => entry.rank < 99)
      .sort((a, b) => a.rank - b.rank);
    const directSet = new Set(direct.map(({ company }) => company.company_number));
    const fuzzy = new Fuse(companies, fuseOptions).search(query.slice(0, 120))
      .filter((result) => !directSet.has(result.item.company_number))
      .map((result) => result.item);

    matches = [...direct.map(({ company }) => company), ...fuzzy];
  }

  return matches.filter((company) =>
    (state === "All states" || company.state === state) &&
    (status === "All statuses" || company.status === status)
  );
}

export function getFilterOptions(companies: Company[]) {
  return {
    states: [...new Set(companies.map((company) => company.state))].sort(),
    statuses: [...new Set(companies.map((company) => company.status))].sort()
  };
}