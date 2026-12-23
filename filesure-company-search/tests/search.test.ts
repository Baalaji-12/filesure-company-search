import { describe, expect, it } from "vitest";
import { normalize, searchCompanies } from "../src/lib/search";
import type { Company } from "../src/types";

const sample: Company[] = [
  { company_number: "U12345TN2020PTC000001", name: "ABC Technologies Private Limited", old_name: "ABC Tech Services Pvt Ltd", state: "Tamil Nadu", incorporated: "2020-01-01", status: "Active", paid_up_capital_inr: 1000000 },
  { company_number: "U54321MH2019PLC000002", name: "ABC Technology India Limited", old_name: null, state: "Maharashtra", incorporated: "2019-01-01", status: "Strike Off", paid_up_capital_inr: 2000000 }
];

describe("company search", () => {
  it("normalizes case, punctuation and extra spaces", () => {
    expect(normalize("  ABC—TECHNOLOGIES  ")).toBe("abc technologies");
  });
  it("finds a current name by partial query", () => {
    expect(searchCompanies(sample, "ABC Technologies")[0].company_number).toBe(sample[0].company_number);
  });
  it("finds a previous name", () => {
    expect(searchCompanies(sample, "ABC Tech Services")[0].company_number).toBe(sample[0].company_number);
  });
  it("finds a company by registration number", () => {
    expect(searchCompanies(sample, "U12345TN")[0].company_number).toBe(sample[0].company_number);
  });
  it("applies state and status filters together", () => {
    expect(searchCompanies(sample, "ABC", "Tamil Nadu", "Active")).toHaveLength(1);
    expect(searchCompanies(sample, "ABC", "Tamil Nadu", "Strike Off")).toHaveLength(0);
  });
  it("returns no results for an unrelated query", () => {
    expect(searchCompanies(sample, "zzzz-no-company-match")).toHaveLength(0);
  });
  it("returns all rows for an empty query", () => {
    expect(searchCompanies(sample, "")).toHaveLength(2);
  });
  it("does not treat punctuation-only input as an empty search", () => {
    expect(searchCompanies(sample, "!!! ???")).toHaveLength(0);
  });
});