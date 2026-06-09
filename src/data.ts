export interface IncomeType {
  code: string;
  name_fi: string;
  name_en: string;
  tax_rate: number; // flat withholding rate used for demo calculations
  description: string;
}

export interface Employee {
  id: string;
  first_name: string;
  last_name: string;
  ssn_masked: string;
  employment_type: string;
  department: string;
  hourly_rate: number;
  monthly_salary: number;
  tax_card_rate: number; // personal withholding rate %
  municipality: string;
  iban: string;
}

// Finnish income types (tulolajit) — subset of Incomes Register codes
export const INCOME_TYPES: IncomeType[] = [
  {
    code: "101",
    name_fi: "Aikapalkka",
    name_en: "Time-based wage",
    tax_rate: 25,
    description: "Regular hourly/monthly wage based on time worked",
  },
  {
    code: "102",
    name_fi: "Urakkapalkka",
    name_en: "Piece-rate wage",
    tax_rate: 25,
    description: "Wage based on completed units or tasks",
  },
  {
    code: "201",
    name_fi: "Ylityökorvaus",
    name_en: "Overtime compensation",
    tax_rate: 30,
    description: "Extra pay for hours worked beyond normal working hours (TES)",
  },
  {
    code: "210",
    name_fi: "Vuorotyölisä",
    name_en: "Shift work supplement",
    tax_rate: 25,
    description: "Supplement paid for evening, night or weekend shifts",
  },
  {
    code: "301",
    name_fi: "Lomakorvaus",
    name_en: "Holiday compensation",
    tax_rate: 28,
    description: "Compensation for accrued but untaken annual leave",
  },
  {
    code: "302",
    name_fi: "Lomaraha",
    name_en: "Holiday bonus",
    tax_rate: 28,
    description: "Bonus paid at the time of taking annual leave (50 % of holiday pay)",
  },
  {
    code: "401",
    name_fi: "Sairausajan palkka",
    name_en: "Sick pay",
    tax_rate: 25,
    description: "Salary paid during employer-funded sick leave period",
  },
  {
    code: "501",
    name_fi: "Luontoisetu (auto)",
    name_en: "Fringe benefit – company car",
    tax_rate: 35,
    description: "Taxable benefit for private use of a company car",
  },
  {
    code: "502",
    name_fi: "Luontoisetu (puhelin)",
    name_en: "Fringe benefit – phone",
    tax_rate: 25,
    description: "Taxable benefit for private use of an employer-provided phone",
  },
  {
    code: "601",
    name_fi: "Provisiopalkka",
    name_en: "Commission pay",
    tax_rate: 30,
    description: "Performance-based pay calculated as a percentage of sales",
  },
];

// Mock employee roster
export const EMPLOYEES: Employee[] = [
  {
    id: "EMP001",
    first_name: "Mikael",
    last_name: "Virtanen",
    ssn_masked: "150385-****",
    employment_type: "Toistaiseksi voimassa oleva / Permanent",
    department: "Ohjelmistokehitys / Software Development",
    hourly_rate: 38.5,
    monthly_salary: 6160,
    tax_card_rate: 28,
    municipality: "Helsinki",
    iban: "FI21 1234 5600 0007 85",
  },
  {
    id: "EMP002",
    first_name: "Aino",
    last_name: "Mäkinen",
    ssn_masked: "220991-****",
    employment_type: "Määräaikainen / Fixed-term",
    department: "Taloushallinto / Finance",
    hourly_rate: 32.0,
    monthly_salary: 5120,
    tax_card_rate: 22,
    municipality: "Tampere",
    iban: "FI49 5000 9120 0000 35",
  },
  {
    id: "EMP003",
    first_name: "Juhani",
    last_name: "Korhonen",
    ssn_masked: "030178-****",
    employment_type: "Toistaiseksi voimassa oleva / Permanent",
    department: "Myynti / Sales",
    hourly_rate: 29.75,
    monthly_salary: 4760,
    tax_card_rate: 35,
    municipality: "Oulu",
    iban: "FI58 1017 0100 0001 22",
  },
  {
    id: "EMP004",
    first_name: "Sari",
    last_name: "Leinonen",
    ssn_masked: "140204-****",
    employment_type: "Osa-aikainen / Part-time",
    department: "Asiakaspalvelu / Customer Service",
    hourly_rate: 18.5,
    monthly_salary: 0, // hourly-only employee
    tax_card_rate: 15,
    municipality: "Turku",
    iban: "FI26 8000 1400 0502 67",
  },
];
