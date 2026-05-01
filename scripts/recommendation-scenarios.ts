import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { cases as legacyCases } from "../data/cases.js";
import { graphicsCards as legacyGraphicsCards } from "../data/graphicsCards.js";
import { hdds as legacyHdds } from "../data/hdds.js";
import { motherboards as legacyMotherboards } from "../data/motherboards.js";
import { powerSupplies as legacyPowerSupplies } from "../data/powerSupplies.js";
import { processors as legacyProcessors } from "../data/processors.js";
import { ram as legacyRam } from "../data/ram.js";
import { ssds as legacySsds } from "../data/ssds.js";
import { catalogExtensions } from "../lib/pc-builder/catalog-extensions";
import { defaultBudgetCaps, defaultPreferences, getRecommendation } from "../lib/pc-builder/recommendation";
import type {
  BuildProfile,
  Catalog,
  GraphicsCard,
  Hdd,
  Motherboard,
  PartKey,
  PcCase,
  PowerSupply,
  Preferences,
  Processor,
  RamKit,
  Recommendation,
  Ssd,
  StorageMode,
} from "../lib/pc-builder/types";

type LegacyProcessor = {
  idProcesor: number;
  Producent: string;
  Nazwa: string;
  Socket: string;
  IloscRdzeni: number;
  TaktowanieMin: number;
  TaktowanieMax: number;
  Integra: number;
  OdblokowanyMnoznik: number;
  "PobórMocy": number;
  Cena: number;
};

type LegacyGraphicsCard = {
  idKartyGraficzne: number;
  Producent: string;
  UkladGraficzny: string;
  RayTracing: number;
  Pamiec: number;
  RodzajPamieci: string;
  Taktowanie: number;
  RdzenieCUDA: number;
  MocZasilacza: number;
  Gwarancja: number;
  Cena: number;
};

type LegacyMotherboard = {
  idPlytyGlowne: number;
  Producent: string;
  Model: string;
  Gniazdo: string;
  TypPamieci: string;
  LiczbaWejscRam: number;
  ZlaczaSATA: number;
  Format: string;
  Cena: number;
  Wielkosc: number;
};

type LegacyRamKit = {
  idpamiecram: number;
  Producent: string;
  Model: string;
  Taktowanie: number;
  Opoznienie: number;
  LiczbaKosci: number;
  Cena: number;
  IloscPamieci: number;
};

type LegacyPowerSupply = {
  idzasilacze: number;
  Producent: string;
  Nazwa: string;
  Certyfikat: string;
  Moc: number;
  Standard: string;
  Sprawnosc: number;
  Cena: number;
};

type LegacySsd = {
  iddyskissd: number;
  Producent: string;
  Nazwa: string;
  Typ: string;
  Pojemnosc: number;
  Cena: number;
  Wydajnosc: number;
};

type LegacyHdd = {
  iddyski: number;
  Producent: string;
  Nazwa: string;
  Typ: string;
  Pojemnosc: number;
  Cena: number;
  Predkosc: number;
};

type LegacyCase = {
  idobudowy: number;
  Producent: string;
  Nazwa: string;
  Standard: string;
  Cena: number;
  Wentylatory: number;
  Podswietlenie: number;
  MAXWentylatory: number;
  Szklo: number;
  Wielkosc: number;
};

type Scenario = {
  name: string;
  profile: BuildProfile;
  totalBudget: number;
  storageMode?: StorageMode;
  overrides?: Partial<Omit<Preferences, "budgetCaps" | "profile" | "storageMode" | "totalBudget">>;
  budgetCaps?: Partial<Preferences["budgetCaps"]>;
};

type ScenarioReport = {
  name: string;
  profile: BuildProfile;
  totalBudget: number;
  totalPrice: number;
  compatibilityScore: number;
  profileFitScore: number;
  valueScore: number;
  budgetUtilization: number;
  cpuBudgetShare: number;
  gpuBudgetShare: number;
  psuHeadroomWatts: number;
  issues: string[];
  warnings: string[];
  parts: Record<PartKey, string | null>;
  checks: string[];
  failures: string[];
};

const baselinePath = path.join(process.cwd(), "scripts", "recommendation-baseline.json");
const reportPath = path.join(process.cwd(), ".recommendation-report.json");

const scenarios: Scenario[] = [
  {
    name: "gaming_5000",
    profile: "gaming",
    totalBudget: 5000,
    overrides: { performance: 92, workstation: 20, efficiency: 45, capacity: 34, aesthetics: 18 },
    budgetCaps: { graphicsCard: 2700, processor: 1300, motherboard: 900, ram: 650, powerSupply: 650, ssd: 600, case: 550 },
  },
  {
    name: "gaming_8500",
    profile: "gaming",
    totalBudget: 8500,
    overrides: { performance: 96, workstation: 35, efficiency: 42, capacity: 48, aesthetics: 24 },
    budgetCaps: { graphicsCard: 4700, processor: 2300, motherboard: 1400, ram: 900, powerSupply: 900, ssd: 900, case: 700 },
  },
  {
    name: "gaming_12000",
    profile: "gaming",
    totalBudget: 12000,
    overrides: { performance: 100, workstation: 42, efficiency: 38, capacity: 55, aesthetics: 35 },
    budgetCaps: { graphicsCard: 7200, processor: 3300, motherboard: 2300, ram: 1200, powerSupply: 1300, ssd: 1200, case: 1000 },
  },
  {
    name: "workstation_8500",
    profile: "workstation",
    totalBudget: 8500,
    overrides: { performance: 72, workstation: 96, efficiency: 46, capacity: 84, aesthetics: 12 },
    budgetCaps: { graphicsCard: 3800, processor: 2900, motherboard: 1700, ram: 1100, powerSupply: 1000, ssd: 1000, hdd: 800, case: 800 },
  },
  {
    name: "creator_10000",
    profile: "creator",
    totalBudget: 10000,
    overrides: { performance: 88, workstation: 80, efficiency: 42, capacity: 78, aesthetics: 30 },
    budgetCaps: { graphicsCard: 5200, processor: 3000, motherboard: 1800, ram: 1300, powerSupply: 1100, ssd: 1200, hdd: 900, case: 900 },
  },
  {
    name: "quiet_7000",
    profile: "quiet",
    totalBudget: 7000,
    overrides: { performance: 70, workstation: 45, efficiency: 95, capacity: 45, aesthetics: 12 },
    budgetCaps: { graphicsCard: 3500, processor: 2200, motherboard: 1500, ram: 900, powerSupply: 1200, ssd: 900, case: 900 },
  },
  {
    name: "budget_4000",
    profile: "budget",
    totalBudget: 4000,
    overrides: { performance: 72, workstation: 15, efficiency: 60, capacity: 28, aesthetics: 0 },
    budgetCaps: { graphicsCard: 1900, processor: 900, motherboard: 650, ram: 450, powerSupply: 450, ssd: 350, case: 350 },
  },
  {
    name: "balanced_default",
    profile: "balanced",
    totalBudget: defaultPreferences.totalBudget,
    overrides: {
      performance: defaultPreferences.performance,
      workstation: defaultPreferences.workstation,
      efficiency: defaultPreferences.efficiency,
      capacity: defaultPreferences.capacity,
      aesthetics: defaultPreferences.aesthetics,
    },
  },
];

function bool(value: number) {
  return value === 1;
}

function ramMemoryType(row: LegacyRamKit) {
  const descriptor = `${row.Producent} ${row.Model}`.toUpperCase();
  if (descriptor.includes("DDR5")) return "DDR5";
  if (descriptor.includes("DDR4")) return "DDR4";
  return row.Taktowanie >= 4800 ? "DDR5" : "DDR4";
}

function identityKey(...values: Array<string | number | boolean | null | undefined>) {
  return values
    .filter((value) => value !== null && value !== undefined && String(value).trim().length > 0)
    .map((value) => String(value).trim().toLowerCase())
    .join("|");
}

function mergeRows<T extends { price_pln: number }>(baseRows: T[], extensionRows: T[], getKey: (row: T) => string) {
  const seen = new Set(baseRows.map(getKey));
  const merged = [...baseRows];

  extensionRows.forEach((row) => {
    const key = getKey(row);
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(row);
    }
  });

  return merged.sort((a, b) => a.price_pln - b.price_pln);
}

function createCatalogFixture(): Catalog {
  const processors: Processor[] = (legacyProcessors as LegacyProcessor[]).map((row) => ({
    id: row.idProcesor,
    manufacturer: row.Producent,
    name: row.Nazwa,
    socket: row.Socket,
    cores: row.IloscRdzeni,
    base_clock_ghz: row.TaktowanieMin,
    boost_clock_ghz: row.TaktowanieMax,
    integrated_graphics: bool(row.Integra),
    unlocked_multiplier: bool(row.OdblokowanyMnoznik),
    power_watts: row["PobórMocy"],
    price_pln: row.Cena,
  }));
  const graphicsCards: GraphicsCard[] = (legacyGraphicsCards as LegacyGraphicsCard[]).map((row) => ({
    id: row.idKartyGraficzne,
    manufacturer: row.Producent,
    chipset: row.UkladGraficzny,
    ray_tracing: bool(row.RayTracing),
    vram_gb: row.Pamiec,
    memory_type: row.RodzajPamieci,
    clock_mhz: row.Taktowanie,
    cuda_cores: row.RdzenieCUDA,
    recommended_psu_watts: row.MocZasilacza,
    warranty_months: row.Gwarancja,
    price_pln: row.Cena,
  }));
  const motherboards: Motherboard[] = (legacyMotherboards as LegacyMotherboard[]).map((row) => ({
    id: row.idPlytyGlowne,
    manufacturer: row.Producent,
    model: row.Model,
    socket: row.Gniazdo,
    memory_type: row.TypPamieci,
    ram_slots: row.LiczbaWejscRam,
    sata_ports: row.ZlaczaSATA,
    form_factor: row.Format,
    price_pln: row.Cena,
    size_rank: row.Wielkosc,
  }));
  const ramKits: RamKit[] = (legacyRam as LegacyRamKit[]).map((row) => ({
    id: row.idpamiecram,
    manufacturer: row.Producent,
    model: row.Model,
    memory_type: ramMemoryType(row),
    clock_mhz: row.Taktowanie,
    latency_cl: row.Opoznienie,
    sticks: row.LiczbaKosci,
    price_pln: row.Cena,
    capacity_gb: row.IloscPamieci,
  }));
  const powerSupplies: PowerSupply[] = (legacyPowerSupplies as LegacyPowerSupply[]).map((row) => ({
    id: row.idzasilacze,
    manufacturer: row.Producent,
    name: row.Nazwa,
    certification: row.Certyfikat,
    wattage: row.Moc,
    standard: row.Standard,
    efficiency: row.Sprawnosc,
    price_pln: row.Cena,
  }));
  const ssds: Ssd[] = (legacySsds as LegacySsd[]).map((row) => ({
    id: row.iddyskissd,
    manufacturer: row.Producent,
    name: row.Nazwa,
    drive_type: row.Typ,
    capacity_gb: row.Pojemnosc,
    price_pln: row.Cena,
    performance_score: row.Wydajnosc,
  }));
  const hdds: Hdd[] = (legacyHdds as LegacyHdd[]).map((row) => ({
    id: row.iddyski,
    manufacturer: row.Producent,
    name: row.Nazwa,
    drive_type: row.Typ,
    capacity_tb: row.Pojemnosc,
    price_pln: row.Cena,
    rpm: row.Predkosc,
  }));
  const cases: PcCase[] = (legacyCases as LegacyCase[]).map((row) => ({
    id: row.idobudowy,
    manufacturer: row.Producent,
    name: row.Nazwa,
    form_factor: row.Standard,
    price_pln: row.Cena,
    included_fans: row.Wentylatory,
    lighting: bool(row.Podswietlenie),
    max_fans: row.MAXWentylatory,
    glass_panel: bool(row.Szklo),
    size_rank: row.Wielkosc,
  }));

  return {
    processors: mergeRows(processors, catalogExtensions.processors, (row) => identityKey(row.manufacturer, row.name, row.socket)),
    graphicsCards: mergeRows(graphicsCards, catalogExtensions.graphicsCards, (row) => identityKey(row.manufacturer, row.chipset, row.vram_gb)),
    motherboards: mergeRows(motherboards, catalogExtensions.motherboards, (row) => identityKey(row.manufacturer, row.model, row.socket)),
    ramKits: mergeRows(ramKits, catalogExtensions.ramKits, (row) =>
      identityKey(row.manufacturer, row.model, row.memory_type, row.capacity_gb, row.clock_mhz, row.latency_cl)
    ),
    powerSupplies: mergeRows(powerSupplies, catalogExtensions.powerSupplies, (row) => identityKey(row.manufacturer, row.name, row.wattage)),
    ssds: mergeRows(ssds, catalogExtensions.ssds, (row) => identityKey(row.manufacturer, row.name, row.capacity_gb)),
    hdds: mergeRows(hdds, catalogExtensions.hdds, (row) => identityKey(row.manufacturer, row.name, row.capacity_tb)),
    cases: mergeRows(cases, catalogExtensions.cases, (row) => identityKey(row.manufacturer, row.name, row.form_factor)),
  };
}

function createPreferences(scenario: Scenario): Preferences {
  return {
    ...defaultPreferences,
    ...scenario.overrides,
    profile: scenario.profile,
    storageMode: scenario.storageMode ?? "profile",
    totalBudget: scenario.totalBudget,
    budgetCaps: {
      ...defaultBudgetCaps,
      ...scenario.budgetCaps,
    },
  };
}

function partName(recommendation: Recommendation, key: PartKey) {
  const part = recommendation.build[key];
  if (!part) return null;

  if (key === "graphicsCard") return `${part.manufacturer} ${(part as GraphicsCard).chipset}`;
  if (key === "motherboard") return `${part.manufacturer} ${(part as Motherboard).model}`;
  return `${part.manufacturer} ${(part as { name?: string; model?: string }).name ?? (part as { model?: string }).model ?? ""}`.trim();
}

function evaluateQuality(scenario: Scenario, recommendation: Recommendation) {
  const failures: string[] = [];
  const checks: string[] = [];
  const totalBudget = scenario.totalBudget;

  const requireCheck = (condition: boolean, message: string) => {
    if (condition) {
      checks.push(message);
    } else {
      failures.push(message);
    }
  };

  requireCheck(recommendation.compatibilityScore === 100, "full compatibility");
  requireCheck(recommendation.issues.length === 0, "no hard issues");
  requireCheck(recommendation.warnings.length === 0, "no warnings");
  requireCheck(recommendation.totalPrice <= totalBudget, "inside total budget");
  requireCheck(Boolean(recommendation.build.ssd), "has primary SSD");
  requireCheck(recommendation.diagnostics.psuHeadroomWatts >= 0 && recommendation.diagnostics.psuHeadroomWatts <= 550, "reasonable PSU headroom");
  requireCheck(recommendation.diagnostics.profileFitScore >= 68, "profile fit >= 68");
  requireCheck(recommendation.diagnostics.valueScore >= 68, "value score >= 68");

  if (scenario.profile === "gaming") {
    requireCheck(recommendation.diagnostics.gpuBudgetShare >= 32, "gaming GPU share >= 32%");
    requireCheck(!recommendation.build.hdd, "gaming skips HDD by default");
  }

  if (scenario.profile === "workstation" || scenario.profile === "creator") {
    requireCheck(Boolean(recommendation.build.hdd), "workstation/creator includes archive storage");
    requireCheck((recommendation.build.ram?.capacity_gb ?? 0) >= 32, "workstation/creator has at least 32 GB RAM");
    requireCheck((recommendation.build.graphicsCard?.vram_gb ?? 0) >= 12, "workstation/creator has at least 12 GB VRAM");
  }

  if (scenario.profile === "budget" || scenario.profile === "quiet") {
    requireCheck(!recommendation.build.hdd, `${scenario.profile} skips HDD by default`);
  }

  if (scenario.totalBudget >= 7000) {
    const socket = recommendation.build.processor?.socket ?? "";
    requireCheck(socket === "AM5" || socket === "1851", "mid/high budget uses a current platform");
  }

  if (scenario.profile !== "budget") {
    requireCheck(recommendation.diagnostics.budgetUtilization >= 74, "uses at least 74% of budget");
  }

  return { checks, failures };
}

function runScenarios() {
  const catalog = createCatalogFixture();

  return scenarios.map((scenario): ScenarioReport => {
    const preferences = createPreferences(scenario);
    const recommendation = getRecommendation(catalog, preferences);
    const { checks, failures } = evaluateQuality(scenario, recommendation);

    return {
      name: scenario.name,
      profile: scenario.profile,
      totalBudget: scenario.totalBudget,
      totalPrice: recommendation.totalPrice,
      compatibilityScore: recommendation.compatibilityScore,
      profileFitScore: recommendation.diagnostics.profileFitScore,
      valueScore: recommendation.diagnostics.valueScore,
      budgetUtilization: recommendation.diagnostics.budgetUtilization,
      cpuBudgetShare: recommendation.diagnostics.cpuBudgetShare,
      gpuBudgetShare: recommendation.diagnostics.gpuBudgetShare,
      psuHeadroomWatts: recommendation.diagnostics.psuHeadroomWatts,
      issues: recommendation.issues,
      warnings: recommendation.warnings,
      parts: {
        processor: partName(recommendation, "processor"),
        graphicsCard: partName(recommendation, "graphicsCard"),
        motherboard: partName(recommendation, "motherboard"),
        ram: partName(recommendation, "ram"),
        powerSupply: partName(recommendation, "powerSupply"),
        ssd: partName(recommendation, "ssd"),
        hdd: partName(recommendation, "hdd"),
        case: partName(recommendation, "case"),
      },
      checks,
      failures,
    };
  });
}

function toBaseline(reports: ScenarioReport[]) {
  return {
    updatedAt: new Date().toISOString(),
    scenarios: Object.fromEntries(
      reports.map((report) => [
        report.name,
        {
          profile: report.profile,
          totalBudget: report.totalBudget,
          totalPrice: report.totalPrice,
          parts: report.parts,
          profileFitScore: report.profileFitScore,
          valueScore: report.valueScore,
          budgetUtilization: report.budgetUtilization,
          gpuBudgetShare: report.gpuBudgetShare,
          psuHeadroomWatts: report.psuHeadroomWatts,
        },
      ])
    ),
  };
}

async function readBaseline() {
  return JSON.parse(await readFile(baselinePath, "utf-8")) as ReturnType<typeof toBaseline>;
}

function printReport(reports: ScenarioReport[]) {
  console.table(
    reports.map((report) => ({
      scenario: report.name,
      profile: report.profile,
      total: report.totalPrice,
      budget: report.totalBudget,
      fit: report.profileFitScore,
      value: report.valueScore,
      gpu: report.parts.graphicsCard,
      cpu: report.parts.processor,
      failures: report.failures.length,
    }))
  );

  reports.forEach((report) => {
    if (report.failures.length > 0) {
      console.error(`\n${report.name} failed quality gates:`);
      report.failures.forEach((failure) => console.error(`- ${failure}`));
    }
  });
}

async function main() {
  const mode = process.argv[2] ?? "report";
  const reports = runScenarios();
  await writeFile(reportPath, `${JSON.stringify({ generatedAt: new Date().toISOString(), reports }, null, 2)}\n`);

  if (mode === "update-baseline") {
    await writeFile(baselinePath, `${JSON.stringify(toBaseline(reports), null, 2)}\n`);
    printReport(reports);
    console.log(`Updated ${baselinePath}`);
    return;
  }

  printReport(reports);

  if (mode === "check") {
    const baseline = await readBaseline();
    const baselineFailures = reports.flatMap((report) => {
      const expected = baseline.scenarios[report.name as keyof typeof baseline.scenarios];
      if (!expected) return [`${report.name}: missing baseline`];

      const partFailures = (Object.keys(report.parts) as PartKey[])
        .filter((key) => report.parts[key] !== expected.parts[key])
        .map((key) => `${report.name}: ${key} changed from ${expected.parts[key] ?? "none"} to ${report.parts[key] ?? "none"}`);

      return [
        ...partFailures,
        Math.abs(report.totalPrice - expected.totalPrice) > 0 ? `${report.name}: total changed from ${expected.totalPrice} to ${report.totalPrice}` : "",
      ].filter(Boolean);
    });
    const qualityFailures = reports.flatMap((report) => report.failures.map((failure) => `${report.name}: ${failure}`));
    const failures = [...baselineFailures, ...qualityFailures];

    if (failures.length > 0) {
      console.error("\nRecommendation check failed:");
      failures.forEach((failure) => console.error(`- ${failure}`));
      process.exitCode = 1;
      return;
    }

    console.log("\nRecommendation check passed.");
  }
}

void main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
