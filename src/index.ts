import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { INCOME_TYPES, EMPLOYEES } from "./data.js";

// Finnish statutory deductions applied on top of the income-type tax rate
const PENSION_RATE = 0.0745;    // TyEL employee contribution 2024
const UNEMPLOYMENT_RATE = 0.0079; // Unemployment insurance employee share 2024

function computeSalary(
  baseSalary: number,
  incomeTaxRate: number,
  hoursWorked: number,
): {
  gross_salary: number;
  income_tax: number;
  pension_deduction: number;
  unemployment_deduction: number;
  net_salary: number;
  hours_worked: number;
  effective_hourly_rate: number;
} {
  // If hours supplied, treat base_salary as an hourly rate
  const gross = hoursWorked > 0 ? baseSalary * hoursWorked : baseSalary;

  const pension = +(gross * PENSION_RATE).toFixed(2);
  const unemployment = +(gross * UNEMPLOYMENT_RATE).toFixed(2);
  const taxableIncome = gross - pension - unemployment;
  const incomeTax = +(taxableIncome * (incomeTaxRate / 100)).toFixed(2);
  const net = +(gross - pension - unemployment - incomeTax).toFixed(2);

  return {
    gross_salary: +gross.toFixed(2),
    income_tax: incomeTax,
    pension_deduction: pension,
    unemployment_deduction: unemployment,
    net_salary: net,
    hours_worked: hoursWorked,
    effective_hourly_rate: hoursWorked > 0 ? +baseSalary.toFixed(2) : 0,
  };
}

const server = new McpServer({
  name: "salaxy-mcp",
  version: "1.0.0",
});

// ── Tool: get_income_types ──────────────────────────────────────────────────
server.tool(
  "get_income_types",
  "Returns the list of Finnish payroll income types (tulolajit) supported by this server, including their Incomes Register codes, Finnish/English names, and indicative withholding tax rates.",
  {},
  async () => {
    const formatted = INCOME_TYPES.map((t) => ({
      code: t.code,
      name_fi: t.name_fi,
      name_en: t.name_en,
      indicative_tax_rate_pct: t.tax_rate,
      description: t.description,
    }));

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ income_types: formatted }, null, 2),
        },
      ],
    };
  },
);

// ── Tool: calculate_salary ──────────────────────────────────────────────────
server.tool(
  "calculate_salary",
  "Calculates gross and net salary for a Finnish employee. Applies the income-type withholding rate plus statutory TyEL pension (7.45 %) and unemployment insurance (0.79 %) deductions. Pass hours_worked > 0 to treat base_salary as an hourly rate; pass 0 to treat it as a monthly salary.",
  {
    base_salary: z
      .number()
      .positive()
      .describe("Hourly rate (€) when hours_worked > 0, otherwise monthly salary (€)"),
    income_type_code: z
      .string()
      .describe("Incomes Register income type code, e.g. '101' for time-based wage"),
    hours_worked: z
      .number()
      .min(0)
      .describe("Hours worked in the pay period; use 0 for a fixed monthly salary"),
  },
  async ({ base_salary, income_type_code, hours_worked }) => {
    const incomeType = INCOME_TYPES.find((t) => t.code === income_type_code);

    if (!incomeType) {
      const validCodes = INCOME_TYPES.map((t) => t.code).join(", ");
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              error: `Unknown income_type_code '${income_type_code}'. Valid codes: ${validCodes}`,
            }),
          },
        ],
        isError: true,
      };
    }

    const result = computeSalary(base_salary, incomeType.tax_rate, hours_worked);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              income_type: {
                code: incomeType.code,
                name_fi: incomeType.name_fi,
                name_en: incomeType.name_en,
              },
              currency: "EUR",
              deduction_rates: {
                income_tax_pct: incomeType.tax_rate,
                pension_pct: PENSION_RATE * 100,
                unemployment_pct: UNEMPLOYMENT_RATE * 100,
              },
              ...result,
            },
            null,
            2,
          ),
        },
      ],
    };
  },
);

// ── Tool: get_employee ──────────────────────────────────────────────────────
server.tool(
  "get_employee",
  "Returns mock employee master data by employee ID. Available IDs: EMP001, EMP002, EMP003, EMP004.",
  {
    employee_id: z
      .string()
      .describe("Employee identifier, e.g. 'EMP001'"),
  },
  async ({ employee_id }) => {
    const employee = EMPLOYEES.find(
      (e) => e.id.toLowerCase() === employee_id.toLowerCase(),
    );

    if (!employee) {
      const validIds = EMPLOYEES.map((e) => e.id).join(", ");
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              error: `Employee '${employee_id}' not found. Available IDs: ${validIds}`,
            }),
          },
        ],
        isError: true,
      };
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ employee }, null, 2),
        },
      ],
    };
  },
);

// ── Start server ────────────────────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Salaxy MCP server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
