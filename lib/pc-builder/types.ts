export type Processor = {
  id: number;
  manufacturer: string;
  name: string;
  socket: string;
  cores: number;
  base_clock_ghz: number;
  boost_clock_ghz: number;
  integrated_graphics: boolean;
  unlocked_multiplier: boolean;
  power_watts: number;
  price_pln: number;
};

export type GraphicsCard = {
  id: number;
  manufacturer: string;
  chipset: string;
  ray_tracing: boolean;
  vram_gb: number;
  memory_type: string;
  clock_mhz: number;
  cuda_cores: number;
  recommended_psu_watts: number;
  warranty_months: number;
  price_pln: number;
};

export type Motherboard = {
  id: number;
  manufacturer: string;
  model: string;
  socket: string;
  memory_type: string;
  ram_slots: number;
  sata_ports: number;
  form_factor: string;
  price_pln: number;
  size_rank: number;
};

export type RamKit = {
  id: number;
  manufacturer: string;
  model: string;
  memory_type?: string;
  clock_mhz: number;
  latency_cl: number;
  sticks: number;
  price_pln: number;
  capacity_gb: number;
};

export type PowerSupply = {
  id: number;
  manufacturer: string;
  name: string;
  certification: string;
  wattage: number;
  standard: string;
  efficiency: number;
  price_pln: number;
};

export type Ssd = {
  id: number;
  manufacturer: string;
  name: string;
  drive_type: string;
  capacity_gb: number;
  price_pln: number;
  performance_score: number;
};

export type Hdd = {
  id: number;
  manufacturer: string;
  name: string;
  drive_type: string;
  capacity_tb: number;
  price_pln: number;
  rpm: number;
};

export type PcCase = {
  id: number;
  manufacturer: string;
  name: string;
  form_factor: string;
  price_pln: number;
  included_fans: number;
  lighting: boolean;
  max_fans: number;
  glass_panel: boolean;
  size_rank: number;
};

export type Catalog = {
  processors: Processor[];
  graphicsCards: GraphicsCard[];
  motherboards: Motherboard[];
  ramKits: RamKit[];
  powerSupplies: PowerSupply[];
  ssds: Ssd[];
  hdds: Hdd[];
  cases: PcCase[];
};

export type PartKey =
  | "processor"
  | "graphicsCard"
  | "motherboard"
  | "ram"
  | "powerSupply"
  | "ssd"
  | "hdd"
  | "case";

export type BudgetCaps = Record<PartKey, number>;

export type LockedPartIds = Partial<Record<PartKey, number>>;

export type BuildProfile = "balanced" | "gaming" | "workstation" | "creator" | "budget" | "quiet";

export type StorageMode = "profile" | "ssd-only" | "ssd-hdd";

export type Preferences = {
  profile: BuildProfile;
  storageMode: StorageMode;
  totalBudget: number;
  performance: number;
  workstation: number;
  efficiency: number;
  capacity: number;
  aesthetics: number;
  budgetCaps: BudgetCaps;
};

export type SelectedBuild = {
  processor: Scored<Processor> | null;
  graphicsCard: Scored<GraphicsCard> | null;
  motherboard: Scored<Motherboard> | null;
  ram: Scored<RamKit> | null;
  powerSupply: Scored<PowerSupply> | null;
  ssd: Scored<Ssd> | null;
  hdd: Scored<Hdd> | null;
  case: Scored<PcCase> | null;
};

export type Alternatives = {
  processor: Scored<Processor>[];
  graphicsCard: Scored<GraphicsCard>[];
  motherboard: Scored<Motherboard>[];
  ram: Scored<RamKit>[];
  powerSupply: Scored<PowerSupply>[];
  ssd: Scored<Ssd>[];
  hdd: Scored<Hdd>[];
  case: Scored<PcCase>[];
};

export type Scored<T> = T & {
  score: number;
};

export type Recommendation = {
  build: SelectedBuild;
  alternatives: Alternatives;
  totalPrice: number;
  compatibilityScore: number;
  diagnostics: RecommendationDiagnostics;
  issues: string[];
  warnings: string[];
};

export type RecommendationDiagnostics = {
  profile: BuildProfile;
  storageMode: StorageMode;
  requiredPartKeys: PartKey[];
  optionalPartKeys: PartKey[];
  budgetUtilization: number;
  budgetFitScore: number;
  profileFitScore: number;
  valueScore: number;
  balanceScore: number;
  performanceScore: number;
  gpuBudgetShare: number;
  cpuBudgetShare: number;
  psuHeadroomWatts: number;
  why: string[];
};
