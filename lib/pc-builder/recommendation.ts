import type {
  Alternatives,
  BudgetCaps,
  Catalog,
  GraphicsCard,
  Hdd,
  Motherboard,
  PcCase,
  PowerSupply,
  Preferences,
  Processor,
  RamKit,
  Recommendation,
  Scored,
  Ssd,
} from "./types";

export const defaultBudgetCaps: BudgetCaps = {
  processor: 1700,
  graphicsCard: 3600,
  motherboard: 1100,
  ram: 650,
  powerSupply: 650,
  ssd: 450,
  hdd: 350,
  case: 350,
};

export const defaultPreferences: Preferences = {
  totalBudget: 8500,
  performance: 82,
  workstation: 55,
  efficiency: 45,
  capacity: 58,
  aesthetics: 35,
  budgetCaps: defaultBudgetCaps,
};

const emptyAlternatives: Alternatives = {
  processor: [],
  graphicsCard: [],
  motherboard: [],
  ram: [],
  powerSupply: [],
  ssd: [],
  hdd: [],
  case: [],
};

function maxOf<T>(items: T[], getter: (item: T) => number) {
  return Math.max(1, ...items.map(getter));
}

function minOf<T>(items: T[], getter: (item: T) => number) {
  return Math.min(...items.map(getter).filter((value) => Number.isFinite(value) && value > 0));
}

function benefit(value: number, max: number) {
  return max <= 0 ? 0 : value / max;
}

function costBenefit(value: number, min: number) {
  return value <= 0 ? 0 : min / value;
}

function weighted(parts: Array<[number, number]>) {
  const totalWeight = parts.reduce((sum, [, weight]) => sum + weight, 0) || 1;
  return parts.reduce((sum, [value, weight]) => sum + value * weight, 0) / totalWeight;
}

function rank<T>(items: T[], score: (item: T) => number): Scored<T>[] {
  return items
    .map((item) => ({ ...item, score: Math.round(score(item) * 1000) / 10 }))
    .sort((a, b) => b.score - a.score || getPrice(a) - getPrice(b));
}

function underBudget<T>(items: Scored<T>[], maxPrice: number) {
  return items.filter((item) => getPrice(item) <= maxPrice);
}

function top<T>(items: Scored<T>[], count = 3) {
  return items.slice(0, count);
}

function getPrice(item: unknown) {
  return typeof item === "object" && item !== null && "price_pln" in item
    ? Number((item as { price_pln: number }).price_pln)
    : 0;
}

function formFactorRank(formFactor: string) {
  const normalized = formFactor.toLowerCase().replace("-", "");
  if (normalized.includes("mini")) return 1;
  if (normalized.includes("matx")) return 3;
  if (normalized.includes("eatx")) return 6;
  if (normalized.includes("atx")) return 5;
  return 3;
}

function supportsFormFactor(pcCase: PcCase, motherboard: Motherboard) {
  return Math.max(pcCase.size_rank, formFactorRank(pcCase.form_factor)) >= Math.max(motherboard.size_rank, formFactorRank(motherboard.form_factor));
}

function sumSelected(build: Recommendation["build"]) {
  return Object.values(build).reduce((sum, item) => sum + (item ? getPrice(item) : 0), 0);
}

export function getRandomPreferences(): Preferences {
  const random = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

  return {
    totalBudget: random(4200, 12500),
    performance: random(35, 100),
    workstation: random(20, 95),
    efficiency: random(10, 90),
    capacity: random(20, 95),
    aesthetics: random(0, 90),
    budgetCaps: {
      processor: random(650, 3200),
      graphicsCard: random(1500, 8200),
      motherboard: random(500, 2600),
      ram: random(300, 1800),
      powerSupply: random(300, 1300),
      ssd: random(120, 900),
      hdd: random(180, 800),
      case: random(180, 900),
    },
  };
}

export function getRecommendation(catalog: Catalog, preferences: Preferences): Recommendation {
  const cpuMaxCores = maxOf(catalog.processors, (item) => item.cores);
  const cpuMaxBoost = maxOf(catalog.processors, (item) => item.boost_clock_ghz);
  const cpuMinPower = minOf(catalog.processors, (item) => item.power_watts);
  const gpuMaxCuda = maxOf(catalog.graphicsCards, (item) => item.cuda_cores);
  const gpuMaxVram = maxOf(catalog.graphicsCards, (item) => item.vram_gb);
  const gpuMinPower = minOf(catalog.graphicsCards, (item) => item.recommended_psu_watts);
  const motherboardMaxRamSlots = maxOf(catalog.motherboards, (item) => item.ram_slots);
  const motherboardMaxSata = maxOf(catalog.motherboards, (item) => item.sata_ports);
  const ramMaxCapacity = maxOf(catalog.ramKits, (item) => item.capacity_gb);
  const ramMaxClock = maxOf(catalog.ramKits, (item) => item.clock_mhz);
  const ramMinLatency = minOf(catalog.ramKits, (item) => item.latency_cl);
  const psuMaxEfficiency = maxOf(catalog.powerSupplies, (item) => item.efficiency);
  const psuMaxWattage = maxOf(catalog.powerSupplies, (item) => item.wattage);
  const ssdMaxCapacity = maxOf(catalog.ssds, (item) => item.capacity_gb);
  const ssdMaxPerformance = maxOf(catalog.ssds, (item) => item.performance_score);
  const hddMaxCapacity = maxOf(catalog.hdds, (item) => item.capacity_tb);
  const hddMaxRpm = maxOf(catalog.hdds, (item) => item.rpm);
  const caseMaxFans = maxOf(catalog.cases, (item) => item.included_fans);
  const caseMaxFanSlots = maxOf(catalog.cases, (item) => item.max_fans);

  const processorRanked = rank<Processor>(catalog.processors, (item) =>
    weighted([
      [benefit(item.cores, cpuMaxCores), preferences.workstation + 10],
      [benefit(item.boost_clock_ghz, cpuMaxBoost), preferences.performance + 15],
      [item.integrated_graphics ? 1 : 0.3, 20],
      [item.unlocked_multiplier ? 1 : 0.45, preferences.performance / 2],
      [costBenefit(item.power_watts, cpuMinPower), preferences.efficiency],
    ])
  );

  const graphicsRanked = rank<GraphicsCard>(catalog.graphicsCards, (item) =>
    weighted([
      [benefit(item.cuda_cores, gpuMaxCuda), preferences.performance + 20],
      [benefit(item.vram_gb, gpuMaxVram), preferences.workstation + preferences.capacity / 2],
      [item.ray_tracing ? 1 : 0.2, preferences.performance / 2],
      [costBenefit(item.recommended_psu_watts, gpuMinPower), preferences.efficiency],
    ])
  );

  const processorCandidates = underBudget(processorRanked, preferences.budgetCaps.processor);
  const graphicsCandidates = underBudget(graphicsRanked, preferences.budgetCaps.graphicsCard);
  const processor = processorCandidates[0] ?? null;
  const graphicsCard = graphicsCandidates[0] ?? null;

  const motherboardRanked = rank<Motherboard>(catalog.motherboards, (item) =>
    weighted([
      [benefit(item.ram_slots, motherboardMaxRamSlots), preferences.workstation],
      [benefit(item.sata_ports, motherboardMaxSata), preferences.capacity],
      [benefit(item.size_rank, 6), 20],
    ])
  );

  const motherboardCandidates = underBudget(
    motherboardRanked.filter((item) => !processor || item.socket === processor.socket),
    preferences.budgetCaps.motherboard
  );
  const motherboard = motherboardCandidates[0] ?? null;

  const ramRanked = rank<RamKit>(catalog.ramKits, (item) =>
    weighted([
      [benefit(item.capacity_gb, ramMaxCapacity), preferences.capacity + preferences.workstation],
      [benefit(item.clock_mhz, ramMaxClock), preferences.performance],
      [costBenefit(item.latency_cl, ramMinLatency), preferences.performance / 2],
    ])
  );

  const ramCandidates = underBudget(
    ramRanked.filter((item) => !motherboard || item.sticks <= motherboard.ram_slots),
    preferences.budgetCaps.ram
  );
  const ram = ramCandidates[0] ?? null;

  const powerRanked = rank<PowerSupply>(catalog.powerSupplies, (item) =>
    weighted([
      [benefit(item.efficiency, psuMaxEfficiency), preferences.efficiency + 30],
      [benefit(item.wattage, psuMaxWattage), 35],
      [costBenefit(item.price_pln, minOf(catalog.powerSupplies, (psu) => psu.price_pln)), 10],
    ])
  );

  const powerCandidates = underBudget(
    powerRanked.filter((item) => !graphicsCard || item.wattage >= graphicsCard.recommended_psu_watts),
    preferences.budgetCaps.powerSupply
  );
  const powerSupply = powerCandidates[0] ?? null;

  const ssdRanked = rank<Ssd>(catalog.ssds, (item) =>
    weighted([
      [benefit(item.capacity_gb, ssdMaxCapacity), preferences.capacity],
      [benefit(item.performance_score, ssdMaxPerformance), preferences.performance],
    ])
  );
  const ssdCandidates = underBudget(ssdRanked, preferences.budgetCaps.ssd);
  const ssd = ssdCandidates[0] ?? null;

  const hddRanked = rank<Hdd>(catalog.hdds, (item) =>
    weighted([
      [benefit(item.capacity_tb, hddMaxCapacity), preferences.capacity + 10],
      [benefit(item.rpm, hddMaxRpm), preferences.performance / 2],
    ])
  );
  const hddCandidates = underBudget(hddRanked, preferences.budgetCaps.hdd);
  const hdd = hddCandidates[0] ?? null;

  const caseRanked = rank<PcCase>(catalog.cases, (item) =>
    weighted([
      [benefit(item.included_fans, caseMaxFans), preferences.efficiency],
      [benefit(item.max_fans, caseMaxFanSlots), preferences.workstation],
      [item.lighting ? 1 : 0.25, preferences.aesthetics],
      [item.glass_panel ? 1 : 0.35, preferences.aesthetics],
      [benefit(item.size_rank, 6), 20],
    ])
  );

  const caseCandidates = underBudget(
    caseRanked.filter((item) => !motherboard || supportsFormFactor(item, motherboard)),
    preferences.budgetCaps.case
  );
  const pcCase = caseCandidates[0] ?? null;

  const build = {
    processor,
    graphicsCard,
    motherboard,
    ram,
    powerSupply,
    ssd,
    hdd,
    case: pcCase,
  };

  const totalPrice = sumSelected(build);
  const issues: string[] = [];
  const warnings: string[] = [];

  if (!processor) issues.push("Processor cap is too low for any CPU in the catalog.");
  if (!graphicsCard) issues.push("Graphics card cap is too low for any GPU in the catalog.");
  if (!motherboard) issues.push("No motherboard fits the selected CPU socket and motherboard cap.");
  if (!ram) issues.push("No RAM kit fits the selected motherboard slot count and RAM cap.");
  if (!powerSupply) issues.push("No power supply meets the selected GPU requirement and PSU cap.");
  if (!ssd) issues.push("SSD cap is too low for any SSD in the catalog.");
  if (!hdd) issues.push("HDD cap is too low for any HDD in the catalog.");
  if (!pcCase) issues.push("No case fits the selected motherboard size and case cap.");
  if (totalPrice > preferences.totalBudget) {
    warnings.push("The selected parts fit their category caps but exceed the total build budget.");
  }

  const missingPenalty = issues.length * 11;
  const budgetPenalty = totalPrice > preferences.totalBudget ? 14 : 0;
  const compatibilityScore = Math.max(0, Math.round(100 - missingPenalty - budgetPenalty));

  return {
    build,
    alternatives: {
      ...emptyAlternatives,
      processor: top(processorCandidates.slice(1)),
      graphicsCard: top(graphicsCandidates.slice(1)),
      motherboard: top(motherboardCandidates.slice(1)),
      ram: top(ramCandidates.slice(1)),
      powerSupply: top(powerCandidates.slice(1)),
      ssd: top(ssdCandidates.slice(1)),
      hdd: top(hddCandidates.slice(1)),
      case: top(caseCandidates.slice(1)),
    },
    totalPrice,
    compatibilityScore,
    issues,
    warnings,
  };
}
