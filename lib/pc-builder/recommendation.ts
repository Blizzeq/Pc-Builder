import type {
  Alternatives,
  BudgetCaps,
  BuildProfile,
  Catalog,
  GraphicsCard,
  Hdd,
  LockedPartIds,
  Motherboard,
  PartKey,
  PcCase,
  PowerSupply,
  Preferences,
  Processor,
  RamKit,
  Recommendation,
  RecommendationDiagnostics,
  Scored,
  SelectedBuild,
  Ssd,
  StorageMode,
} from "./types";

export const partKeys: PartKey[] = ["processor", "graphicsCard", "motherboard", "ram", "powerSupply", "ssd", "hdd", "case"];

const requiredPartKeys: PartKey[] = ["processor", "graphicsCard", "motherboard", "ram", "powerSupply", "ssd", "case"];
const optionalPartKeys: PartKey[] = ["hdd"];

export const defaultBudgetCaps: BudgetCaps = {
  processor: 2600,
  graphicsCard: 6200,
  motherboard: 1800,
  ram: 1100,
  powerSupply: 1200,
  ssd: 1100,
  hdd: 900,
  case: 900,
};

export const defaultPreferences: Preferences = {
  profile: "balanced",
  storageMode: "profile",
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

type ProfileRange = {
  min: number;
  max: number;
};

type ProfileConfig = {
  label: string;
  partWeights: Record<PartKey, number>;
  cpuBudgetShare: ProfileRange;
  gpuBudgetShare: ProfileRange;
  targetBudgetUtilization: number;
  hddCapacityThreshold: number;
  currentPlatformBudget: number;
  ramTargetGb: number;
  vramTargetGb: number;
  valueWeight: number;
  efficiencyWeight: number;
  platformWeight: number;
  quietBias: number;
};

const profileConfigs: Record<BuildProfile, ProfileConfig> = {
  balanced: {
    label: "Balanced",
    partWeights: {
      processor: 1.15,
      graphicsCard: 1.35,
      motherboard: 0.7,
      ram: 0.85,
      powerSupply: 0.55,
      ssd: 0.8,
      hdd: 0.25,
      case: 0.45,
    },
    cpuBudgetShare: { min: 0.14, max: 0.25 },
    gpuBudgetShare: { min: 0.3, max: 0.48 },
    targetBudgetUtilization: 0.9,
    hddCapacityThreshold: 72,
    currentPlatformBudget: 6200,
    ramTargetGb: 32,
    vramTargetGb: 12,
    valueWeight: 18,
    efficiencyWeight: 1,
    platformWeight: 1,
    quietBias: 0,
  },
  gaming: {
    label: "Gaming",
    partWeights: {
      processor: 0.95,
      graphicsCard: 2.25,
      motherboard: 0.55,
      ram: 0.75,
      powerSupply: 0.55,
      ssd: 0.75,
      hdd: 0.05,
      case: 0.4,
    },
    cpuBudgetShare: { min: 0.11, max: 0.22 },
    gpuBudgetShare: { min: 0.4, max: 0.6 },
    targetBudgetUtilization: 0.92,
    hddCapacityThreshold: 101,
    currentPlatformBudget: 5800,
    ramTargetGb: 32,
    vramTargetGb: 12,
    valueWeight: 14,
    efficiencyWeight: 0.6,
    platformWeight: 0.9,
    quietBias: 0,
  },
  workstation: {
    label: "Workstation",
    partWeights: {
      processor: 1.65,
      graphicsCard: 1.35,
      motherboard: 0.9,
      ram: 1.25,
      powerSupply: 0.7,
      ssd: 0.9,
      hdd: 0.55,
      case: 0.45,
    },
    cpuBudgetShare: { min: 0.18, max: 0.32 },
    gpuBudgetShare: { min: 0.24, max: 0.42 },
    targetBudgetUtilization: 0.91,
    hddCapacityThreshold: 52,
    currentPlatformBudget: 6500,
    ramTargetGb: 64,
    vramTargetGb: 16,
    valueWeight: 13,
    efficiencyWeight: 0.75,
    platformWeight: 1.05,
    quietBias: 0,
  },
  creator: {
    label: "Creator",
    partWeights: {
      processor: 1.35,
      graphicsCard: 1.7,
      motherboard: 0.75,
      ram: 1.15,
      powerSupply: 0.65,
      ssd: 1.05,
      hdd: 0.45,
      case: 0.45,
    },
    cpuBudgetShare: { min: 0.16, max: 0.28 },
    gpuBudgetShare: { min: 0.32, max: 0.5 },
    targetBudgetUtilization: 0.91,
    hddCapacityThreshold: 62,
    currentPlatformBudget: 6200,
    ramTargetGb: 64,
    vramTargetGb: 16,
    valueWeight: 13,
    efficiencyWeight: 0.8,
    platformWeight: 1,
    quietBias: 0,
  },
  budget: {
    label: "Budget",
    partWeights: {
      processor: 0.85,
      graphicsCard: 1.65,
      motherboard: 0.45,
      ram: 0.65,
      powerSupply: 0.45,
      ssd: 0.6,
      hdd: 0.05,
      case: 0.35,
    },
    cpuBudgetShare: { min: 0.1, max: 0.22 },
    gpuBudgetShare: { min: 0.34, max: 0.55 },
    targetBudgetUtilization: 0.94,
    hddCapacityThreshold: 101,
    currentPlatformBudget: 7200,
    ramTargetGb: 16,
    vramTargetGb: 8,
    valueWeight: 26,
    efficiencyWeight: 0.65,
    platformWeight: 0.65,
    quietBias: 0,
  },
  quiet: {
    label: "Quiet",
    partWeights: {
      processor: 1,
      graphicsCard: 1.15,
      motherboard: 0.65,
      ram: 0.75,
      powerSupply: 0.85,
      ssd: 0.8,
      hdd: 0,
      case: 0.8,
    },
    cpuBudgetShare: { min: 0.14, max: 0.25 },
    gpuBudgetShare: { min: 0.28, max: 0.45 },
    targetBudgetUtilization: 0.88,
    hddCapacityThreshold: 101,
    currentPlatformBudget: 6400,
    ramTargetGb: 32,
    vramTargetGb: 12,
    valueWeight: 15,
    efficiencyWeight: 1.7,
    platformWeight: 0.9,
    quietBias: 1,
  },
};

type CatalogStats = {
  cpuMaxCores: number;
  cpuMaxBoost: number;
  cpuMinPower: number;
  gpuMaxCoreCount: number;
  gpuMaxVram: number;
  gpuMinPower: number;
  motherboardMaxRamSlots: number;
  motherboardMaxSata: number;
  ramMaxCapacity: number;
  ramMaxClock: number;
  ramMinLatency: number;
  psuMaxEfficiency: number;
  psuMaxWattage: number;
  psuMinPrice: number;
  ssdMaxCapacity: number;
  ssdMaxPerformance: number;
  hddMaxCapacity: number;
  hddMaxRpm: number;
  caseMaxFans: number;
  caseMaxFanSlots: number;
};

type EvaluatedBuild = {
  build: SelectedBuild;
  totalPrice: number;
  score: number;
  diagnostics: RecommendationDiagnostics;
};

type CandidatePoolSize = {
  rankedCount?: number;
  valueCount?: number;
  cheapCount?: number;
  maxCount?: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function round(value: number, decimals = 1) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function maxOf<T>(items: T[], getter: (item: T) => number) {
  return Math.max(1, ...items.map(getter).filter((value) => Number.isFinite(value)));
}

function minOf<T>(items: T[], getter: (item: T) => number) {
  const values = items.map(getter).filter((value) => Number.isFinite(value) && value > 0);
  return values.length > 0 ? Math.min(...values) : 1;
}

function benefit(value: number, max: number) {
  return max <= 0 ? 0 : clamp(value / max, 0, 1);
}

function costBenefit(value: number, min: number) {
  return value <= 0 ? 0 : clamp(min / value, 0, 1);
}

function weighted(parts: Array<[number, number]>) {
  const usableParts = parts.filter(([, weight]) => weight > 0);
  const totalWeight = usableParts.reduce((sum, [, weight]) => sum + weight, 0) || 1;
  return usableParts.reduce((sum, [value, weight]) => sum + clamp(value, 0, 100) * weight, 0) / totalWeight;
}

function getPrice(item: unknown) {
  return typeof item === "object" && item !== null && "price_pln" in item
    ? Number((item as { price_pln: number }).price_pln)
    : 0;
}

function rank<T>(items: T[], score: (item: T) => number): Scored<T>[] {
  return items
    .map((item) => ({ ...item, score: round(clamp(score(item), 0, 100)) }))
    .sort((a, b) => b.score - a.score || getPrice(a) - getPrice(b));
}

function underBudget<T>(items: Scored<T>[], maxPrice: number) {
  return items.filter((item) => getPrice(item) <= maxPrice);
}

function formFactorRank(formFactor: string) {
  const normalized = formFactor.toLowerCase().replace("-", "");
  if (normalized.includes("mini")) return 1;
  if (normalized.includes("matx") || normalized.includes("mATX".toLowerCase())) return 3;
  if (normalized.includes("eatx")) return 6;
  if (normalized.includes("atx")) return 5;
  return 3;
}

function supportsFormFactor(pcCase: PcCase, motherboard: Motherboard) {
  return Math.max(pcCase.size_rank, formFactorRank(pcCase.form_factor)) >= Math.max(motherboard.size_rank, formFactorRank(motherboard.form_factor));
}

function isCurrentPlatformSocket(socket: string) {
  const normalized = socket.trim().toUpperCase();
  return normalized === "AM5" || normalized === "1851";
}

function isModernPsu(psu: PowerSupply) {
  const standard = psu.standard.toUpperCase();
  return standard.includes("ATX 3") || standard.includes("SFX");
}

function getProfileConfig(preferences: Preferences) {
  return profileConfigs[preferences.profile] ?? profileConfigs.balanced;
}

function shouldIncludeHdd(preferences: Preferences, lockedPartIds: LockedPartIds = {}) {
  if (typeof lockedPartIds.hdd === "number") return true;
  if (preferences.storageMode === "ssd-hdd") return true;
  if (preferences.storageMode === "ssd-only") return false;

  return preferences.capacity >= getProfileConfig(preferences).hddCapacityThreshold;
}

function getActivePartKeys(preferences: Preferences, lockedPartIds: LockedPartIds = {}) {
  return shouldIncludeHdd(preferences, lockedPartIds) ? partKeys : requiredPartKeys;
}

function getPartWeights(preferences: Preferences, lockedPartIds: LockedPartIds = {}) {
  const config = getProfileConfig(preferences);
  const activeKeys = getActivePartKeys(preferences, lockedPartIds);
  const weights = { ...config.partWeights };

  if (!activeKeys.includes("hdd")) {
    weights.hdd = 0;
  }

  return weights;
}

export function getRamMemoryType(part: Pick<RamKit, "manufacturer" | "model" | "memory_type" | "clock_mhz">) {
  const explicitType = part.memory_type?.trim().toUpperCase();
  if (explicitType) return explicitType;

  const descriptor = `${part.manufacturer} ${part.model}`.toUpperCase();
  if (descriptor.includes("DDR5")) return "DDR5";
  if (descriptor.includes("DDR4")) return "DDR4";

  return part.clock_mhz >= 4800 ? "DDR5" : "DDR4";
}

export function getGpuRequiredPsuWatts(card: Pick<GraphicsCard, "recommended_psu_watts"> | null | undefined) {
  if (!card) return 0;

  const rawRequirement = Number(card.recommended_psu_watts) || 0;
  if (rawRequirement <= 0) return 0;

  return rawRequirement < 250 ? Math.ceil((rawRequirement + 300) / 50) * 50 : rawRequirement;
}

export function describeGpuPowerRequirement(card: Pick<GraphicsCard, "recommended_psu_watts">) {
  const rawRequirement = Number(card.recommended_psu_watts) || 0;
  const normalizedRequirement = getGpuRequiredPsuWatts(card);

  if (rawRequirement > 0 && rawRequirement < 250) {
    return `${normalizedRequirement} W rec. (${rawRequirement} W board)`;
  }

  return `${normalizedRequirement} W rec.`;
}

function gpuCoreCount(card: Pick<GraphicsCard, "cuda_cores" | "clock_mhz">) {
  return Number(card.cuda_cores) || Math.round((Number(card.clock_mhz) || 0) * 1.5);
}

function sumSelected(build: Recommendation["build"]) {
  return Object.values(build).reduce((sum, item) => sum + (item ? getPrice(item) : 0), 0);
}

function getLockedOrCapped<T extends { id: number }>(items: Scored<T>[], cap: number, lockedId?: number) {
  const lockedItem = typeof lockedId === "number" ? items.find((item) => item.id === lockedId) : null;

  if (lockedItem && getPrice(lockedItem) <= cap) {
    return [lockedItem];
  }

  return underBudget(items, cap);
}

function pushUniqueById<T extends { id: number }>(target: Scored<T>[], item: Scored<T>) {
  if (!target.some((existing) => existing.id === item.id)) {
    target.push(item);
  }
}

function candidatePool<T extends { id: number }>(
  items: Scored<T>[],
  lockedId?: number,
  { rankedCount = 6, valueCount = 4, cheapCount = 2, maxCount = 8 }: CandidatePoolSize = {}
) {
  const lockedItem = typeof lockedId === "number" ? items.find((item) => item.id === lockedId) : null;
  if (lockedItem) return [lockedItem];

  const pool: Scored<T>[] = [];
  items.slice(0, rankedCount).forEach((item) => pushUniqueById(pool, item));
  [...items]
    .sort((a, b) => b.score / Math.max(getPrice(b), 1) - a.score / Math.max(getPrice(a), 1))
    .slice(0, valueCount)
    .forEach((item) => pushUniqueById(pool, item));
  [...items]
    .sort((a, b) => getPrice(a) - getPrice(b))
    .slice(0, cheapCount)
    .forEach((item) => pushUniqueById(pool, item));

  return pool.sort((a, b) => b.score - a.score || getPrice(a) - getPrice(b)).slice(0, maxCount);
}

function partIdentity(item: unknown) {
  if (typeof item !== "object" || item === null) return "";

  const part = item as {
    manufacturer?: unknown;
    name?: unknown;
    chipset?: unknown;
    model?: unknown;
  };

  return [part.manufacturer, part.name, part.chipset, part.model]
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .join("|")
    .trim()
    .toLowerCase();
}

function alternativesFor<T extends { id: number }>(items: Scored<T>[], selected: Scored<T> | null, count = 3) {
  const selectedIdentity = partIdentity(selected);
  const seenIdentities = new Set<string>();

  return items
    .filter((item) => {
      const identity = partIdentity(item);

      if (item.id === selected?.id || (identity && identity === selectedIdentity) || seenIdentities.has(identity)) {
        return false;
      }

      if (identity) {
        seenIdentities.add(identity);
      }

      return true;
    })
    .slice(0, count);
}

function buildAlternatives({
  processorCandidates,
  graphicsCandidates,
  motherboardCandidates,
  ramCandidates,
  powerCandidates,
  ssdCandidates,
  hddCandidates,
  caseCandidates,
  build,
}: {
  processorCandidates: Scored<Processor>[];
  graphicsCandidates: Scored<GraphicsCard>[];
  motherboardCandidates: Scored<Motherboard>[];
  ramCandidates: Scored<RamKit>[];
  powerCandidates: Scored<PowerSupply>[];
  ssdCandidates: Scored<Ssd>[];
  hddCandidates: Scored<Hdd>[];
  caseCandidates: Scored<PcCase>[];
  build: SelectedBuild;
}): Alternatives {
  return {
    ...emptyAlternatives,
    processor: alternativesFor(processorCandidates, build.processor),
    graphicsCard: alternativesFor(graphicsCandidates, build.graphicsCard),
    motherboard: alternativesFor(motherboardCandidates, build.motherboard),
    ram: alternativesFor(ramCandidates, build.ram),
    powerSupply: alternativesFor(powerCandidates, build.powerSupply),
    ssd: alternativesFor(ssdCandidates, build.ssd),
    hdd: alternativesFor(hddCandidates, build.hdd),
    case: alternativesFor(caseCandidates, build.case),
  };
}

function buildStats(catalog: Catalog): CatalogStats {
  return {
    cpuMaxCores: maxOf(catalog.processors, (item) => item.cores),
    cpuMaxBoost: maxOf(catalog.processors, (item) => item.boost_clock_ghz),
    cpuMinPower: minOf(catalog.processors, (item) => item.power_watts),
    gpuMaxCoreCount: maxOf(catalog.graphicsCards, (item) => gpuCoreCount(item)),
    gpuMaxVram: maxOf(catalog.graphicsCards, (item) => item.vram_gb),
    gpuMinPower: minOf(catalog.graphicsCards, (item) => getGpuRequiredPsuWatts(item)),
    motherboardMaxRamSlots: maxOf(catalog.motherboards, (item) => item.ram_slots),
    motherboardMaxSata: maxOf(catalog.motherboards, (item) => item.sata_ports),
    ramMaxCapacity: maxOf(catalog.ramKits, (item) => item.capacity_gb),
    ramMaxClock: maxOf(catalog.ramKits, (item) => item.clock_mhz),
    ramMinLatency: minOf(catalog.ramKits, (item) => item.latency_cl),
    psuMaxEfficiency: maxOf(catalog.powerSupplies, (item) => item.efficiency),
    psuMaxWattage: maxOf(catalog.powerSupplies, (item) => item.wattage),
    psuMinPrice: minOf(catalog.powerSupplies, (item) => item.price_pln),
    ssdMaxCapacity: maxOf(catalog.ssds, (item) => item.capacity_gb),
    ssdMaxPerformance: maxOf(catalog.ssds, (item) => item.performance_score),
    hddMaxCapacity: maxOf(catalog.hdds, (item) => item.capacity_tb),
    hddMaxRpm: maxOf(catalog.hdds, (item) => item.rpm),
    caseMaxFans: maxOf(catalog.cases, (item) => item.included_fans),
    caseMaxFanSlots: maxOf(catalog.cases, (item) => item.max_fans),
  };
}

function scoreProcessor(item: Processor, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);
  const pricePressure = preferences.profile === "budget" ? 28 : config.valueWeight;

  return weighted([
    [benefit(item.cores, stats.cpuMaxCores) * 100, preferences.workstation + 12],
    [benefit(item.boost_clock_ghz, stats.cpuMaxBoost) * 100, preferences.performance + 16],
    [isCurrentPlatformSocket(item.socket) ? 100 : 48, 22 * config.platformWeight],
    [item.integrated_graphics ? 88 : 48, preferences.profile === "budget" ? 18 : 8],
    [item.unlocked_multiplier ? 86 : 54, preferences.performance / 3],
    [costBenefit(item.power_watts, stats.cpuMinPower) * 100, preferences.efficiency * config.efficiencyWeight],
    [costBenefit(item.price_pln, minOf([item], (cpu) => cpu.price_pln)) * 100, 0],
    [costBenefit(item.price_pln, 650) * 100, pricePressure],
  ]);
}

function scoreGraphicsCard(item: GraphicsCard, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);

  return weighted([
    [benefit(gpuCoreCount(item), stats.gpuMaxCoreCount) * 100, preferences.performance + 28],
    [benefit(item.vram_gb, stats.gpuMaxVram) * 100, preferences.workstation + preferences.capacity / 2 + 18],
    [item.ray_tracing ? 96 : 42, preferences.performance / 2],
    [costBenefit(getGpuRequiredPsuWatts(item), stats.gpuMinPower) * 100, preferences.efficiency * config.efficiencyWeight],
    [costBenefit(item.price_pln, 1600) * 100, config.valueWeight],
  ]);
}

function scoreMotherboard(item: Motherboard, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);

  return weighted([
    [isCurrentPlatformSocket(item.socket) ? 100 : 48, 28 * config.platformWeight],
    [item.memory_type.trim().toUpperCase() === "DDR5" ? 100 : 46, 22 * config.platformWeight],
    [benefit(item.ram_slots, stats.motherboardMaxRamSlots) * 100, preferences.workstation],
    [benefit(item.sata_ports, stats.motherboardMaxSata) * 100, preferences.capacity / 2],
    [benefit(item.size_rank, 6) * 100, 12],
    [costBenefit(item.price_pln, 500) * 100, config.valueWeight],
  ]);
}

function scoreRamKit(item: RamKit, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);
  const memoryTypeBonus = getRamMemoryType(item) === "DDR5" ? 100 : preferences.totalBudget < 5500 ? 72 : 48;

  return weighted([
    [benefit(item.capacity_gb, stats.ramMaxCapacity) * 100, preferences.capacity + preferences.workstation + 12],
    [benefit(item.clock_mhz, stats.ramMaxClock) * 100, preferences.performance],
    [costBenefit(item.latency_cl, stats.ramMinLatency) * 100, preferences.performance / 2],
    [memoryTypeBonus, 14 * config.platformWeight],
    [costBenefit(item.price_pln, 300) * 100, config.valueWeight],
  ]);
}

function scorePowerSupply(item: PowerSupply, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);

  return weighted([
    [benefit(item.efficiency, stats.psuMaxEfficiency) * 100, (preferences.efficiency + 32) * config.efficiencyWeight],
    [isModernPsu(item) ? 92 : 58, 18],
    [benefit(item.wattage, stats.psuMaxWattage) * 100, 10],
    [costBenefit(item.price_pln, stats.psuMinPrice) * 100, config.valueWeight + 6],
  ]);
}

function scoreSsd(item: Ssd, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);

  return weighted([
    [benefit(item.capacity_gb, stats.ssdMaxCapacity) * 100, preferences.capacity + 8],
    [benefit(item.performance_score, stats.ssdMaxPerformance) * 100, preferences.performance + 16],
    [item.drive_type.toUpperCase().includes("M.2") ? 95 : 58, 18],
    [costBenefit(item.price_pln, 150) * 100, config.valueWeight],
  ]);
}

function scoreHdd(item: Hdd, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);

  return weighted([
    [benefit(item.capacity_tb, stats.hddMaxCapacity) * 100, preferences.capacity + 12],
    [benefit(item.rpm, stats.hddMaxRpm) * 100, preferences.performance / 3],
    [costBenefit(item.price_pln, 250) * 100, config.valueWeight],
  ]);
}

function scoreCase(item: PcCase, preferences: Preferences, stats: CatalogStats) {
  const config = getProfileConfig(preferences);
  const quietAirflowScore = weighted([
    [benefit(item.included_fans, stats.caseMaxFans) * 100, 55],
    [benefit(item.max_fans, stats.caseMaxFanSlots) * 100, 35],
    [item.lighting ? 50 : 100, 20 * config.quietBias],
  ]);

  return weighted([
    [benefit(item.included_fans, stats.caseMaxFans) * 100, preferences.efficiency],
    [benefit(item.max_fans, stats.caseMaxFanSlots) * 100, preferences.workstation],
    [item.lighting ? 100 : 38, preferences.aesthetics],
    [item.glass_panel ? 92 : 50, preferences.aesthetics],
    [benefit(item.size_rank, 6) * 100, 16],
    [quietAirflowScore, 28 * config.quietBias],
    [costBenefit(item.price_pln, 220) * 100, config.valueWeight],
  ]);
}

function rangeScore(value: number, range: ProfileRange, tolerance = 0.08) {
  if (value >= range.min && value <= range.max) return 100;

  const distance = value < range.min ? range.min - value : value - range.max;
  return clamp(100 - (distance / tolerance) * 100, 0, 100);
}

function targetScore(value: number, target: number) {
  if (target <= 0) return 100;
  return clamp((value / target) * 100, 0, 100);
}

function psuHeadroomScore(headroomWatts: number, profile: BuildProfile) {
  const idealMin = profile === "quiet" ? 180 : 120;
  const idealMax = profile === "quiet" ? 420 : 360;

  if (headroomWatts >= idealMin && headroomWatts <= idealMax) return 100;
  if (headroomWatts < 0) return 0;
  if (headroomWatts < idealMin) return clamp((headroomWatts / idealMin) * 100, 0, 100);

  return clamp(100 - ((headroomWatts - idealMax) / 450) * 100, 35, 100);
}

function evaluateBuild(build: SelectedBuild, preferences: Preferences, lockedPartIds: LockedPartIds = {}): EvaluatedBuild {
  const config = getProfileConfig(preferences);
  const activeKeys = getActivePartKeys(preferences, lockedPartIds);
  const weights = getPartWeights(preferences, lockedPartIds);
  const totalPrice = sumSelected(build);
  const budgetUtilization = preferences.totalBudget > 0 ? totalPrice / preferences.totalBudget : 0;
  const cpuPrice = getPrice(build.processor);
  const gpuPrice = getPrice(build.graphicsCard);
  const gpuBudgetShare = preferences.totalBudget > 0 ? gpuPrice / preferences.totalBudget : 0;
  const cpuBudgetShare = preferences.totalBudget > 0 ? cpuPrice / preferences.totalBudget : 0;
  const gpuRequirement = getGpuRequiredPsuWatts(build.graphicsCard);
  const psuHeadroomWatts = (build.powerSupply?.wattage ?? 0) - gpuRequirement;
  const selectedParts = partKeys
    .map((key) => [key, build[key]] as const)
    .filter(([, item]) => Boolean(item));
  const partQualityScore = weighted(
    selectedParts.map(([key, item]) => [item?.score ?? 0, weights[key]] as [number, number])
  );
  const platformScore = build.processor && build.motherboard && isCurrentPlatformSocket(build.processor.socket) && isCurrentPlatformSocket(build.motherboard.socket)
    ? 100
    : preferences.totalBudget >= config.currentPlatformBudget
      ? 38
      : 72;
  const ramTargetScore = targetScore(build.ram?.capacity_gb ?? 0, config.ramTargetGb);
  const vramTargetScore = targetScore(build.graphicsCard?.vram_gb ?? 0, config.vramTargetGb);
  const storageScore = build.ssd
    ? activeKeys.includes("hdd")
      ? build.hdd
        ? 100
        : 62
      : build.hdd
        ? preferences.profile === "quiet"
          ? 45
          : 76
        : 100
    : 0;
  const cpuShareScore = rangeScore(cpuBudgetShare, config.cpuBudgetShare);
  const gpuShareScore = rangeScore(gpuBudgetShare, config.gpuBudgetShare);
  const balanceScore = weighted([
    [cpuShareScore, 1],
    [gpuShareScore, preferences.profile === "gaming" ? 1.6 : 1.1],
    [psuHeadroomScore(psuHeadroomWatts, preferences.profile), 0.7],
  ]);
  const budgetFitScore =
    budgetUtilization <= 1
      ? clamp(100 - Math.max(0, config.targetBudgetUtilization - budgetUtilization) * 125, 0, 100)
      : clamp(100 - (budgetUtilization - 1) * 250, 0, 100);
  const profileFitScore = weighted([
    [balanceScore, 30],
    [platformScore, 18 * config.platformWeight],
    [ramTargetScore, preferences.profile === "budget" ? 10 : 16],
    [vramTargetScore, preferences.profile === "gaming" || preferences.profile === "creator" ? 20 : 14],
    [storageScore, 12],
    [psuHeadroomScore(psuHeadroomWatts, preferences.profile), 10],
  ]);
  const performanceScore = weighted([
    [build.processor?.score ?? 0, preferences.profile === "workstation" ? 1.4 : 1],
    [build.graphicsCard?.score ?? 0, preferences.profile === "gaming" ? 1.8 : 1.25],
    [build.ram?.score ?? 0, 0.75],
    [build.ssd?.score ?? 0, 0.65],
  ]);
  const efficiencyScore = weighted([
    [costBenefit(build.processor?.power_watts ?? 1, 65) * 100, 1],
    [costBenefit(gpuRequirement || 1, 550) * 100, 1],
    [build.powerSupply?.score ?? 0, 1],
    [psuHeadroomScore(psuHeadroomWatts, preferences.profile), 0.65],
  ]);
  const valueScore = weighted([
    [partQualityScore, 2],
    [budgetFitScore, 1.2],
    [100 - Math.max(0, budgetUtilization - 0.98) * 220, 0.8],
    [preferences.profile === "quiet" ? efficiencyScore : 76, config.quietBias],
  ]);
  const finalScore = weighted([
    [partQualityScore, 34],
    [profileFitScore, 30],
    [valueScore, 20 + config.valueWeight / 3],
    [budgetFitScore, 18],
    [performanceScore, preferences.performance / 18],
    [efficiencyScore, preferences.efficiency / 22],
  ]);

  return {
    build,
    totalPrice,
    score: round(finalScore, 3),
    diagnostics: {
      profile: preferences.profile,
      storageMode: activeKeys.includes("hdd") ? "ssd-hdd" : "ssd-only",
      requiredPartKeys: activeKeys,
      optionalPartKeys,
      budgetUtilization: round(budgetUtilization * 100),
      budgetFitScore: Math.round(budgetFitScore),
      profileFitScore: Math.round(profileFitScore),
      valueScore: Math.round(valueScore),
      balanceScore: Math.round(balanceScore),
      performanceScore: Math.round(performanceScore),
      gpuBudgetShare: round(gpuBudgetShare * 100),
      cpuBudgetShare: round(cpuBudgetShare * 100),
      psuHeadroomWatts,
      why: buildWhyList(build, preferences, {
        budgetUtilization: round(budgetUtilization * 100),
        gpuBudgetShare: round(gpuBudgetShare * 100),
        cpuBudgetShare: round(cpuBudgetShare * 100),
        psuHeadroomWatts,
        profileFitScore: Math.round(profileFitScore),
        valueScore: Math.round(valueScore),
      }),
    },
  };
}

function buildWhyList(
  build: SelectedBuild,
  preferences: Preferences,
  values: Pick<RecommendationDiagnostics, "budgetUtilization" | "gpuBudgetShare" | "cpuBudgetShare" | "psuHeadroomWatts" | "profileFitScore" | "valueScore">
) {
  const config = getProfileConfig(preferences);
  const lines = [
    `${config.label} profile fit ${values.profileFitScore}% with ${values.budgetUtilization}% of budget used.`,
  ];

  if (build.graphicsCard) {
    lines.push(`GPU gets ${values.gpuBudgetShare}% of budget with ${build.graphicsCard.vram_gb} GB VRAM.`);
  }

  if (build.processor && build.motherboard) {
    const platform = isCurrentPlatformSocket(build.processor.socket) ? "modern" : "value";
    lines.push(`${platform} ${build.processor.socket} platform with ${build.motherboard.memory_type} memory.`);
  }

  if (build.ssd && !build.hdd) {
    lines.push("SSD-first storage keeps the build simpler and quieter.");
  } else if (build.ssd && build.hdd) {
    lines.push("Fast primary SSD plus archive HDD for large project storage.");
  }

  if (build.powerSupply && build.graphicsCard) {
    lines.push(`${values.psuHeadroomWatts} W PSU headroom over the GPU recommendation.`);
  }

  return lines.slice(0, 4);
}

export function getRandomPreferences(): Preferences {
  const random = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
  const profiles: BuildProfile[] = ["balanced", "gaming", "workstation", "creator", "budget", "quiet"];
  const profile = profiles[random(0, profiles.length - 1)];
  const storageModes: StorageMode[] = ["profile", "ssd-only", "ssd-hdd"];

  return {
    profile,
    storageMode: storageModes[random(0, storageModes.length - 1)],
    totalBudget: random(4200, 12500),
    performance: random(35, 100),
    workstation: random(20, 95),
    efficiency: random(10, 90),
    capacity: random(20, 95),
    aesthetics: random(0, 90),
    budgetCaps: {
      processor: random(650, 3400),
      graphicsCard: random(1500, 9500),
      motherboard: random(500, 2800),
      ram: random(300, 2000),
      powerSupply: random(300, 1500),
      ssd: random(120, 1100),
      hdd: random(180, 1000),
      case: random(180, 1000),
    },
  };
}

function createFallbackDiagnostics(preferences: Preferences, lockedPartIds: LockedPartIds): RecommendationDiagnostics {
  const activeKeys = getActivePartKeys(preferences, lockedPartIds);

  return {
    profile: preferences.profile,
    storageMode: activeKeys.includes("hdd") ? "ssd-hdd" : "ssd-only",
    requiredPartKeys: activeKeys,
    optionalPartKeys,
    budgetUtilization: 0,
    budgetFitScore: 0,
    profileFitScore: 0,
    valueScore: 0,
    balanceScore: 0,
    performanceScore: 0,
    gpuBudgetShare: 0,
    cpuBudgetShare: 0,
    psuHeadroomWatts: 0,
    why: ["No complete compatible build could be evaluated with the current constraints."],
  };
}

export function getRecommendation(catalog: Catalog, preferences: Preferences, lockedPartIds: LockedPartIds = {}): Recommendation {
  const stats = buildStats(catalog);
  const activeKeys = getActivePartKeys(preferences, lockedPartIds);
  const includeHdd = activeKeys.includes("hdd");

  const processorRanked = rank<Processor>(catalog.processors, (item) => scoreProcessor(item, preferences, stats));
  const graphicsRanked = rank<GraphicsCard>(catalog.graphicsCards, (item) => scoreGraphicsCard(item, preferences, stats));
  const motherboardRanked = rank<Motherboard>(catalog.motherboards, (item) => scoreMotherboard(item, preferences, stats));
  const ramRanked = rank<RamKit>(catalog.ramKits, (item) => scoreRamKit(item, preferences, stats));
  const powerRanked = rank<PowerSupply>(catalog.powerSupplies, (item) => scorePowerSupply(item, preferences, stats));
  const ssdRanked = rank<Ssd>(catalog.ssds, (item) => scoreSsd(item, preferences, stats));
  const hddRanked = rank<Hdd>(catalog.hdds, (item) => scoreHdd(item, preferences, stats));
  const caseRanked = rank<PcCase>(catalog.cases, (item) => scoreCase(item, preferences, stats));

  const processorCandidates = getLockedOrCapped(processorRanked, preferences.budgetCaps.processor, lockedPartIds.processor);
  const graphicsCandidates = getLockedOrCapped(graphicsRanked, preferences.budgetCaps.graphicsCard, lockedPartIds.graphicsCard);
  const ssdCandidates = getLockedOrCapped(ssdRanked, preferences.budgetCaps.ssd, lockedPartIds.ssd);
  const hddCandidates = getLockedOrCapped(hddRanked, preferences.budgetCaps.hdd, lockedPartIds.hdd);

  const processorPool = candidatePool(processorCandidates, lockedPartIds.processor, { rankedCount: 5, valueCount: 3, cheapCount: 2, maxCount: 6 });
  const graphicsPool = candidatePool(graphicsCandidates, lockedPartIds.graphicsCard, { rankedCount: 6, valueCount: 3, cheapCount: 2, maxCount: 7 });
  const ssdPool = candidatePool(ssdCandidates, lockedPartIds.ssd, { rankedCount: 4, valueCount: 3, cheapCount: 2, maxCount: 4 });
  const hddPool = includeHdd
    ? candidatePool(hddCandidates, lockedPartIds.hdd, { rankedCount: 3, valueCount: 2, cheapCount: 2, maxCount: 3 })
    : [null];

  let bestWithinBudget: EvaluatedBuild | null = null;
  let cheapestComplete: EvaluatedBuild | null = null;

  const considerBuild = (build: SelectedBuild) => {
    const evaluated = evaluateBuild(build, preferences, lockedPartIds);

    if (evaluated.totalPrice <= preferences.totalBudget) {
      if (
        !bestWithinBudget ||
        evaluated.score > bestWithinBudget.score ||
        (evaluated.score === bestWithinBudget.score && evaluated.totalPrice < bestWithinBudget.totalPrice)
      ) {
        bestWithinBudget = evaluated;
      }
    } else if (
      !cheapestComplete ||
      evaluated.totalPrice < cheapestComplete.totalPrice ||
      (evaluated.totalPrice === cheapestComplete.totalPrice && evaluated.score > cheapestComplete.score)
    ) {
      cheapestComplete = evaluated;
    }
  };

  for (const processor of processorPool) {
    const motherboardCandidates = getLockedOrCapped(
      motherboardRanked.filter((item) => item.socket === processor.socket),
      preferences.budgetCaps.motherboard,
      lockedPartIds.motherboard
    );
    const motherboardPool = candidatePool(motherboardCandidates, lockedPartIds.motherboard, { rankedCount: 4, valueCount: 2, cheapCount: 2, maxCount: 4 });

    for (const graphicsCard of graphicsPool) {
      const powerCandidates = getLockedOrCapped(
        powerRanked.filter((item) => item.wattage >= getGpuRequiredPsuWatts(graphicsCard)),
        preferences.budgetCaps.powerSupply,
        lockedPartIds.powerSupply
      );
      const powerPool = candidatePool(powerCandidates, lockedPartIds.powerSupply, { rankedCount: 4, valueCount: 2, cheapCount: 2, maxCount: 4 });

      for (const motherboard of motherboardPool) {
        const ramCandidates = getLockedOrCapped(
          ramRanked.filter(
            (item) =>
              item.sticks <= motherboard.ram_slots &&
              getRamMemoryType(item) === motherboard.memory_type.trim().toUpperCase()
          ),
          preferences.budgetCaps.ram,
          lockedPartIds.ram
        );
        const ramPool = candidatePool(ramCandidates, lockedPartIds.ram, { rankedCount: 4, valueCount: 2, cheapCount: 2, maxCount: 4 });
        const caseCandidates = getLockedOrCapped(
          caseRanked.filter((item) => supportsFormFactor(item, motherboard)),
          preferences.budgetCaps.case,
          lockedPartIds.case
        );
        const casePool = candidatePool(caseCandidates, lockedPartIds.case, { rankedCount: 4, valueCount: 2, cheapCount: 2, maxCount: 4 });

        for (const ram of ramPool) {
          for (const powerSupply of powerPool) {
            for (const ssd of ssdPool) {
              for (const hdd of hddPool) {
                for (const pcCase of casePool) {
                  considerBuild({
                    processor,
                    graphicsCard,
                    motherboard,
                    ram,
                    powerSupply,
                    ssd,
                    hdd,
                    case: pcCase,
                  });
                }
              }
            }
          }
        }
      }
    }
  }

  const selectedCompleteBuild = (bestWithinBudget ?? cheapestComplete) as EvaluatedBuild | null;
  const fallbackProcessor = processorCandidates[0] ?? null;
  const fallbackGraphicsCard = graphicsCandidates[0] ?? null;
  const fallbackMotherboardCandidates = getLockedOrCapped(
    motherboardRanked.filter((item) => !fallbackProcessor || item.socket === fallbackProcessor.socket),
    preferences.budgetCaps.motherboard,
    lockedPartIds.motherboard
  );
  const fallbackMotherboard = fallbackMotherboardCandidates[0] ?? null;
  const fallbackRamCandidates = getLockedOrCapped(
    ramRanked.filter(
      (item) =>
        !fallbackMotherboard ||
        (item.sticks <= fallbackMotherboard.ram_slots &&
          getRamMemoryType(item) === fallbackMotherboard.memory_type.trim().toUpperCase())
    ),
    preferences.budgetCaps.ram,
    lockedPartIds.ram
  );
  const fallbackPowerCandidates = getLockedOrCapped(
    powerRanked.filter((item) => !fallbackGraphicsCard || item.wattage >= getGpuRequiredPsuWatts(fallbackGraphicsCard)),
    preferences.budgetCaps.powerSupply,
    lockedPartIds.powerSupply
  );
  const fallbackCaseCandidates = getLockedOrCapped(
    caseRanked.filter((item) => !fallbackMotherboard || supportsFormFactor(item, fallbackMotherboard)),
    preferences.budgetCaps.case,
    lockedPartIds.case
  );

  const fallbackBuild: SelectedBuild = {
    processor: fallbackProcessor,
    graphicsCard: fallbackGraphicsCard,
    motherboard: fallbackMotherboard,
    ram: fallbackRamCandidates[0] ?? null,
    powerSupply: fallbackPowerCandidates[0] ?? null,
    ssd: ssdCandidates[0] ?? null,
    hdd: includeHdd ? hddCandidates[0] ?? null : null,
    case: fallbackCaseCandidates[0] ?? null,
  };
  const build = selectedCompleteBuild?.build ?? fallbackBuild;
  const diagnostics = selectedCompleteBuild?.diagnostics ?? evaluateBuild(build, preferences, lockedPartIds).diagnostics ?? createFallbackDiagnostics(preferences, lockedPartIds);

  const processorOptions = underBudget(processorRanked, preferences.budgetCaps.processor);
  const graphicsOptions = underBudget(graphicsRanked, preferences.budgetCaps.graphicsCard);
  const motherboardOptions = underBudget(
    motherboardRanked.filter((item) => !build.processor || item.socket === build.processor.socket),
    preferences.budgetCaps.motherboard
  );
  const ramOptions = underBudget(
    ramRanked.filter(
      (item) =>
        !build.motherboard ||
        (item.sticks <= build.motherboard.ram_slots && getRamMemoryType(item) === build.motherboard.memory_type.trim().toUpperCase())
    ),
    preferences.budgetCaps.ram
  );
  const powerOptions = underBudget(
    powerRanked.filter((item) => !build.graphicsCard || item.wattage >= getGpuRequiredPsuWatts(build.graphicsCard)),
    preferences.budgetCaps.powerSupply
  );
  const ssdOptions = underBudget(ssdRanked, preferences.budgetCaps.ssd);
  const hddOptions = underBudget(hddRanked, preferences.budgetCaps.hdd);
  const caseOptions = underBudget(
    caseRanked.filter((item) => !build.motherboard || supportsFormFactor(item, build.motherboard)),
    preferences.budgetCaps.case
  );

  const totalPrice = sumSelected(build);
  const issues: string[] = [];
  const warnings: string[] = [];

  if (!build.processor) issues.push("Processor cap is too low for any CPU in the catalog.");
  if (!build.graphicsCard) issues.push("Graphics card cap is too low for any GPU in the catalog.");
  if (!build.motherboard) issues.push("No motherboard fits the selected CPU socket and motherboard cap.");
  if (!build.ram) issues.push("No RAM kit matches the selected motherboard memory type, slot count, and RAM cap.");
  if (!build.powerSupply) issues.push("No power supply meets the selected GPU requirement and PSU cap.");
  if (!build.ssd) issues.push("SSD cap is too low for any SSD in the catalog.");
  if (includeHdd && !build.hdd) issues.push("HDD cap is too low for archive storage in the current storage mode.");
  if (!build.case) issues.push("No case fits the selected motherboard size and case cap.");

  if (!bestWithinBudget && selectedCompleteBuild && totalPrice > preferences.totalBudget) {
    warnings.push("No complete compatible build fits the total budget with the current caps; showing the cheapest complete compatible build.");
  } else if (totalPrice > preferences.totalBudget) {
    warnings.push("The selected parts exceed the total build budget.");
  }

  const lockedLabels: Record<PartKey, string> = {
    processor: "CPU",
    graphicsCard: "GPU",
    motherboard: "motherboard",
    ram: "RAM",
    powerSupply: "PSU",
    ssd: "SSD",
    hdd: "HDD",
    case: "case",
  };

  (Object.keys(lockedLabels) as PartKey[]).forEach((key) => {
    const lockedId = lockedPartIds[key];
    const selectedPart = build[key];

    if (typeof lockedId === "number" && selectedPart?.id !== lockedId) {
      warnings.push(`The manually selected ${lockedLabels[key]} is outside the current caps or compatibility chain and was not used.`);
    }
  });

  const missingRequiredCount = diagnostics.requiredPartKeys.filter((key) => !build[key]).length;
  const missingPenalty = missingRequiredCount * 13;
  const budgetPenalty = totalPrice > preferences.totalBudget ? 14 : 0;
  const compatibilityScore = Math.max(0, Math.round(100 - missingPenalty - budgetPenalty));

  return {
    build,
    alternatives: buildAlternatives({
      processorCandidates: processorOptions,
      graphicsCandidates: graphicsOptions,
      motherboardCandidates: motherboardOptions,
      ramCandidates: ramOptions,
      powerCandidates: powerOptions,
      ssdCandidates: ssdOptions,
      hddCandidates: hddOptions,
      caseCandidates: caseOptions,
      build,
    }),
    totalPrice,
    compatibilityScore,
    diagnostics,
    issues,
    warnings,
  };
}
