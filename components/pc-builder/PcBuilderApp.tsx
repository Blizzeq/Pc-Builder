"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  CircuitBoard,
  Copy,
  Cpu,
  Database,
  DollarSign,
  Fan,
  Gauge,
  HardDrive,
  MemoryStick,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchCatalog } from "@/lib/pc-builder/catalog";
import {
  defaultPreferences,
  describeGpuPowerRequirement,
  getRamMemoryType,
  getRandomPreferences,
  getRecommendation,
} from "@/lib/pc-builder/recommendation";
import type { BuildProfile, Catalog, LockedPartIds, PartKey, Preferences, Recommendation, Scored, StorageMode } from "@/lib/pc-builder/types";

type AnyPart = Record<string, string | number | boolean> & {
  id: number;
  manufacturer: string;
  price_pln: number;
  score: number;
};

type CurrencyCode = "PLN" | "EUR" | "USD";

type NumericPreferenceKey = "totalBudget" | "performance" | "workstation" | "efficiency" | "capacity" | "aesthetics";

type PartDefinition = {
  key: PartKey;
  title: string;
  icon: LucideIcon;
  capLabel: string;
  min: number;
  max: number;
  name: (part: AnyPart) => string;
  details: (part: AnyPart) => Array<[string, string]>;
};

const partDefinitions: PartDefinition[] = [
  {
    key: "processor",
    title: "CPU",
    icon: Cpu,
    capLabel: "CPU cap",
    min: 450,
    max: 3800,
    name: (part) => `${part.manufacturer} ${part.name}`,
    details: (part) => [
      ["Socket", String(part.socket)],
      ["Cores", String(part.cores)],
      ["Boost", `${part.boost_clock_ghz} GHz`],
      ["Power", `${part.power_watts} W`],
    ],
  },
  {
    key: "graphicsCard",
    title: "GPU",
    icon: Monitor,
    capLabel: "GPU cap",
    min: 850,
    max: 10500,
    name: (part) => `${part.manufacturer} ${part.chipset}`,
    details: (part) => [
      ["VRAM", `${part.vram_gb} GB ${part.memory_type}`],
      ["GPU cores", String(part.cuda_cores)],
      ["PSU need", describeGpuPowerRequirement({ recommended_psu_watts: Number(part.recommended_psu_watts) })],
      ["Ray tracing", part.ray_tracing ? "Yes" : "No"],
    ],
  },
  {
    key: "motherboard",
    title: "Motherboard",
    icon: CircuitBoard,
    capLabel: "Board cap",
    min: 350,
    max: 3300,
    name: (part) => `${part.manufacturer} ${part.model}`,
    details: (part) => [
      ["Socket", String(part.socket)],
      ["Memory", String(part.memory_type)],
      ["RAM slots", String(part.ram_slots)],
      ["Form", String(part.form_factor)],
    ],
  },
  {
    key: "ram",
    title: "RAM",
    icon: MemoryStick,
    capLabel: "RAM cap",
    min: 150,
    max: 2600,
    name: (part) => `${part.manufacturer} ${part.model}`,
    details: (part) => [
      [
        "Memory",
        getRamMemoryType({
          manufacturer: part.manufacturer,
          model: String(part.model),
          memory_type: typeof part.memory_type === "string" ? part.memory_type : undefined,
          clock_mhz: Number(part.clock_mhz),
        }),
      ],
      ["Capacity", `${part.capacity_gb} GB`],
      ["Speed", `${part.clock_mhz} MHz`],
      ["Latency", `CL${part.latency_cl}`],
    ],
  },
  {
    key: "powerSupply",
    title: "PSU",
    icon: Zap,
    capLabel: "PSU cap",
    min: 190,
    max: 2800,
    name: (part) => `${part.manufacturer} ${part.name}`,
    details: (part) => [
      ["Wattage", `${part.wattage} W`],
      ["Cert", String(part.certification)],
      ["Standard", String(part.standard)],
      ["Efficiency", `${part.efficiency}/7`],
    ],
  },
  {
    key: "ssd",
    title: "SSD",
    icon: HardDrive,
    capLabel: "SSD cap",
    min: 50,
    max: 1200,
    name: (part) => `${part.manufacturer} ${part.name}`,
    details: (part) => [
      ["Type", String(part.drive_type)],
      ["Capacity", `${part.capacity_gb} GB`],
      ["Performance", `Tier ${part.performance_score}`],
      ["Storage", "Primary"],
    ],
  },
  {
    key: "hdd",
    title: "HDD",
    icon: Database,
    capLabel: "HDD cap",
    min: 150,
    max: 1200,
    name: (part) => `${part.manufacturer} ${part.name}`,
    details: (part) => [
      ["Type", String(part.drive_type)],
      ["Capacity", `${part.capacity_tb} TB`],
      ["Speed", `${part.rpm} RPM`],
      ["Storage", "Archive"],
    ],
  },
  {
    key: "case",
    title: "Case",
    icon: Box,
    capLabel: "Case cap",
    min: 150,
    max: 1100,
    name: (part) => `${part.manufacturer} ${part.name}`,
    details: (part) => [
      ["Form", String(part.form_factor)],
      ["Fans", `${part.included_fans}/${part.max_fans}`],
      ["Lighting", part.lighting ? "Yes" : "No"],
      ["Glass", part.glass_panel ? "Yes" : "No"],
    ],
  },
];

const preferenceSliders = [
  {
    key: "performance",
    label: "Gaming performance",
    icon: Gauge,
    helper: "Prioritizes CPU boost, GPU core count, ray tracing, and fast storage.",
  },
  {
    key: "workstation",
    label: "Workstation load",
    icon: ShieldCheck,
    helper: "Favors CPU cores, VRAM, RAM capacity, expansion slots, and headroom.",
  },
  {
    key: "efficiency",
    label: "Power efficiency",
    icon: Zap,
    helper: "Rewards lower component draw and higher PSU efficiency.",
  },
  {
    key: "capacity",
    label: "Storage and memory",
    icon: HardDrive,
    helper: "Favors RAM size plus SSD/HDD capacity.",
  },
  {
    key: "aesthetics",
    label: "Case aesthetics",
    icon: Sparkles,
    helper: "Weights lighting, glass, fans, and case upgrade room.",
  },
] as const;

const currencyOptions: Array<{ code: CurrencyCode; label: string; rateFromPln: number }> = [
  { code: "PLN", label: "PLN", rateFromPln: 1 },
  { code: "EUR", label: "EUR", rateFromPln: 0.23 },
  { code: "USD", label: "USD", rateFromPln: 0.25 },
];

const profileOptions: Array<{ code: BuildProfile; label: string; helper: string }> = [
  { code: "balanced", label: "Balanced", helper: "General use with modern parts and sane value." },
  { code: "gaming", label: "Gaming", helper: "Pushes more budget into GPU and VRAM." },
  { code: "workstation", label: "Work", helper: "Favors cores, memory, VRAM, and storage headroom." },
  { code: "creator", label: "Creator", helper: "Balances GPU, CPU, RAM, and fast SSD space." },
  { code: "budget", label: "Budget", helper: "Prioritizes price/performance and avoids extras." },
  { code: "quiet", label: "Quiet", helper: "Rewards efficiency, airflow, and SSD-only storage." },
];

const storageModeOptions: Array<{ code: StorageMode; label: string; helper: string }> = [
  { code: "profile", label: "Auto", helper: "Let the profile decide whether archive HDD makes sense." },
  { code: "ssd-only", label: "SSD only", helper: "Skip HDD unless you manually lock one." },
  { code: "ssd-hdd", label: "SSD + HDD", helper: "Force archive storage for large local files." },
];

function getCurrencyOption(currency: CurrencyCode) {
  return currencyOptions.find((option) => option.code === currency) ?? currencyOptions[0];
}

function getProfileOption(profile: BuildProfile) {
  return profileOptions.find((option) => option.code === profile) ?? profileOptions[0];
}

function getStorageModeOption(storageMode: StorageMode) {
  return storageModeOptions.find((option) => option.code === storageMode) ?? storageModeOptions[0];
}

function formatPrice(valuePln: number, currency: CurrencyCode) {
  const option = getCurrencyOption(currency);

  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: option.code,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(valuePln * option.rateFromPln);
}

function formatPriceDelta(valuePln: number, currency: CurrencyCode) {
  if (valuePln === 0) return "same price";
  return `${valuePln > 0 ? "+" : ""}${formatPrice(valuePln, currency)}`;
}

function hasCatalogData(catalog: Catalog | null) {
  return catalog ? Object.values(catalog).every((items) => items.length > 0) : false;
}

function getBuildPart(recommendation: Recommendation, key: PartKey) {
  return recommendation.build[key] as Scored<AnyPart> | null;
}

function getAlternatives(recommendation: Recommendation, key: PartKey) {
  return recommendation.alternatives[key] as Scored<AnyPart>[];
}

function isPartRequired(recommendation: Recommendation, key: PartKey) {
  return recommendation.diagnostics.requiredPartKeys.includes(key);
}

function fallbackCopyToClipboard(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!copied) {
    throw new Error("Clipboard fallback failed.");
  }
}

async function copyTextToClipboard(text: string) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fall back to the legacy copy path below.
  }

  fallbackCopyToClipboard(text);
}

function formatBuildText(recommendation: Recommendation, totalBudget: number, currency: CurrencyCode) {
  const lines = [
    "PC Builder recommendation",
    `Profile: ${getProfileOption(recommendation.diagnostics.profile).label}`,
    `Storage: ${getStorageModeOption(recommendation.diagnostics.storageMode).label}`,
    `Currency: ${currency}`,
    `Total: ${formatPrice(recommendation.totalPrice, currency)}`,
    `Budget: ${formatPrice(totalBudget, currency)}`,
    `Compatibility: ${recommendation.compatibilityScore}%`,
    `Profile fit: ${recommendation.diagnostics.profileFitScore}%`,
    `Value score: ${recommendation.diagnostics.valueScore}%`,
    "",
    "Parts:",
  ];

  partDefinitions.forEach((definition) => {
    const part = getBuildPart(recommendation, definition.key);
    lines.push(part ? `- ${definition.title}: ${definition.name(part)} - ${formatPrice(part.price_pln, currency)}` : `- ${definition.title}: not selected`);
  });

  if (recommendation.issues.length > 0 || recommendation.warnings.length > 0) {
    lines.push("", "Notes:");
    [...recommendation.issues, ...recommendation.warnings].forEach((issue) => {
      lines.push(`- ${issue}`);
    });
  }

  if (recommendation.diagnostics.why.length > 0) {
    lines.push("", "Why this build:");
    recommendation.diagnostics.why.forEach((reason) => {
      lines.push(`- ${reason}`);
    });
  }

  return lines.join("\n");
}

export function PcBuilderApp() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [currency, setCurrency] = useState<CurrencyCode>("PLN");
  const [lockedPartIds, setLockedPartIds] = useState<LockedPartIds>({});
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCatalog = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const nextCatalog = await fetchCatalog();
      setCatalog(nextCatalog);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unknown catalog error.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadCatalog();
  }, []);

  const recommendation = useMemo(() => {
    if (!catalog || !hasCatalogData(catalog)) return null;
    return getRecommendation(catalog, preferences, lockedPartIds);
  }, [catalog, preferences, lockedPartIds]);

  useEffect(() => {
    if (copyStatus === "idle") return;

    const timeout = window.setTimeout(() => setCopyStatus("idle"), 2200);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  const updatePreference = (key: NumericPreferenceKey, value: number) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const updateProfile = (profile: BuildProfile) => {
    setPreferences((current) => ({
      ...current,
      profile,
    }));
    setCopyStatus("idle");
  };

  const updateStorageMode = (storageMode: StorageMode) => {
    setPreferences((current) => ({
      ...current,
      storageMode,
    }));
    setCopyStatus("idle");
  };

  const updateBudgetCap = (key: PartKey, value: number) => {
    setPreferences((current) => ({
      ...current,
      budgetCaps: {
        ...current.budgetCaps,
        [key]: value,
      },
    }));
  };

  const updateCurrency = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    setCopyStatus("idle");
  };

  const selectAlternative = (key: PartKey, id: number) => {
    setLockedPartIds((current) => ({
      ...current,
      [key]: id,
    }));
  };

  const resetConfiguration = () => {
    setPreferences(defaultPreferences);
    setLockedPartIds({});
    setCopyStatus("idle");
  };

  const randomizeConfiguration = () => {
    setPreferences(getRandomPreferences());
    setLockedPartIds({});
    setCopyStatus("idle");
  };

  const copyBuild = async () => {
    if (!recommendation) return;

    try {
      await copyTextToClipboard(formatBuildText(recommendation, preferences.totalBudget, currency));
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background pb-24 text-foreground lg:pb-0">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[420px] border-b border-border/40 bg-[linear-gradient(180deg,hsl(var(--secondary)/0.62)_0%,hsl(var(--background)/0)_82%)]" />
      <div className="quiet-grid pointer-events-none fixed inset-x-0 top-16 h-72 opacity-70" />
      <div className="relative mx-auto grid w-full max-w-[1880px] min-w-0 gap-5 px-3 py-4 min-[380px]:px-4 sm:gap-6 sm:px-6 sm:py-5 lg:px-8 2xl:px-10">
        <SummaryStrip
          isLoading={isLoading}
          recommendation={recommendation}
          totalBudget={preferences.totalBudget}
          currency={currency}
          onRetry={loadCatalog}
          hasError={Boolean(error)}
        />

        <section className="grid min-w-0 gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_392px] 2xl:grid-cols-[minmax(0,1fr)_420px]">
          <main className="order-2 flex min-w-0 flex-col gap-5 sm:gap-6 lg:order-1">
            {isLoading ? <LoadingState /> : null}
            {!isLoading && error ? <ErrorState message={error} onRetry={loadCatalog} /> : null}
            {!isLoading && !error && catalog && !hasCatalogData(catalog) ? <EmptyCatalogState /> : null}

            {!isLoading && !error && recommendation ? (
              <>
                <Issues recommendation={recommendation} />
                <ResultsHeader
                  recommendation={recommendation}
                  currency={currency}
                  onCopyBuild={copyBuild}
                  copyStatus={copyStatus}
                />
                <section className="flex min-w-0 flex-col gap-6">
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="font-heading text-xl font-semibold tracking-normal">Your parts</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        A complete set of compatible parts, ready to compare and adjust.
                      </p>
                    </div>
                    <Badge variant="outline" className="w-fit">
                      {recommendation.diagnostics.requiredPartKeys.length} active categories
                    </Badge>
                  </div>
                  <div className="grid min-w-0 content-start gap-3 min-[520px]:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {partDefinitions.map((part, index) => (
                      <ComponentCard
                        key={part.key}
                        definition={part}
                        part={getBuildPart(recommendation, part.key)}
                        isLocked={lockedPartIds[part.key] === getBuildPart(recommendation, part.key)?.id}
                        isOptional={!isPartRequired(recommendation, part.key)}
                        currency={currency}
                        index={index}
                      />
                    ))}
                  </div>
                  <AlternativesPanel recommendation={recommendation} currency={currency} onSelectPart={selectAlternative} />
                </section>
              </>
            ) : null}
          </main>

          <aside className="order-1 min-w-0 lg:order-2 lg:sticky lg:top-20 lg:self-start">
            <ConfiguratorPanel
              preferences={preferences}
              currency={currency}
              isLoading={isLoading}
              onPreferenceChange={updatePreference}
              onProfileChange={updateProfile}
              onStorageModeChange={updateStorageMode}
              onBudgetCapChange={updateBudgetCap}
              onCurrencyChange={updateCurrency}
              onReset={resetConfiguration}
              onRandomize={randomizeConfiguration}
            />
          </aside>
        </section>
      </div>
      {recommendation ? <MobileStickySummary recommendation={recommendation} currency={currency} /> : null}
    </div>
  );
}

function ConfiguratorPanel({
  preferences,
  currency,
  isLoading,
  onPreferenceChange,
  onProfileChange,
  onStorageModeChange,
  onBudgetCapChange,
  onCurrencyChange,
  onReset,
  onRandomize,
}: {
  preferences: Preferences;
  currency: CurrencyCode;
  isLoading: boolean;
  onPreferenceChange: (key: NumericPreferenceKey, value: number) => void;
  onProfileChange: (profile: BuildProfile) => void;
  onStorageModeChange: (storageMode: StorageMode) => void;
  onBudgetCapChange: (key: PartKey, value: number) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onReset: () => void;
  onRandomize: () => void;
}) {
  return (
    <div className="cozy-surface premium-card premium-enter min-w-0 overflow-hidden rounded-lg ring-1 ring-border/70 backdrop-blur">
      <div className="cozy-panel border-b border-border/60 p-3 min-[380px]:p-4">
        <div className="flex min-w-0 flex-col gap-3 min-[430px]:flex-row min-[430px]:items-center min-[430px]:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <SlidersHorizontal className="h-4 w-4 shrink-0" />
              <span className="truncate">Build controls</span>
            </div>
            <h2 className="mt-1 font-heading text-xl font-semibold tracking-normal">Shape the build</h2>
          </div>
          <div className="w-fit rounded-md bg-background/70 px-3 py-2 text-left ring-1 ring-border/60 min-[430px]:text-right">
            <div className="text-[10px] uppercase text-muted-foreground">Budget</div>
            <div className="font-mono text-sm font-semibold">{formatPrice(preferences.totalBudget, currency)}</div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-3 min-[380px]:p-4 sm:gap-5">
        <ProfileSelector profile={preferences.profile} disabled={isLoading} onProfileChange={onProfileChange} />
        <StorageModeSelector storageMode={preferences.storageMode} disabled={isLoading} onStorageModeChange={onStorageModeChange} />
        <CurrencySelector currency={currency} disabled={isLoading} onCurrencyChange={onCurrencyChange} />
        <Separator />

        <ControlBlock
          label="Total build budget"
          value={preferences.totalBudget}
          min={2500}
          max={16000}
          step={100}
          icon={DollarSign}
          displayValue={formatPrice(preferences.totalBudget, currency)}
          disabled={isLoading}
          onChange={(value) => onPreferenceChange("totalBudget", value)}
        />

        <Tabs defaultValue="priorities" className="min-w-0">
          <TabsList className="grid h-11 w-full grid-cols-2 bg-secondary/60 p-1">
            <TabsTrigger value="priorities">Priorities</TabsTrigger>
            <TabsTrigger value="caps">Caps</TabsTrigger>
          </TabsList>
          <TabsContent value="priorities" className="mt-4 flex flex-col gap-4">
            <div>
              <h3 className="text-sm font-semibold">What matters most</h3>
              <p className="text-xs leading-5 text-muted-foreground">Move the sliders toward the kind of PC you want to build.</p>
            </div>
            {preferenceSliders.map((item) => (
              <ControlBlock
                key={item.key}
                label={item.label}
                value={preferences[item.key]}
                min={0}
                max={100}
                step={1}
                icon={item.icon}
                displayValue={`${preferences[item.key]}%`}
                helper={item.helper}
                disabled={isLoading}
                onChange={(value) => onPreferenceChange(item.key, value)}
              />
            ))}
          </TabsContent>
          <TabsContent value="caps" className="mt-4 flex flex-col gap-4">
            <div>
              <h3 className="text-sm font-semibold">Part price limits</h3>
              <p className="text-xs leading-5 text-muted-foreground">Keep each component inside a comfortable spending range.</p>
            </div>
            {partDefinitions.map((part) => (
              <ControlBlock
                key={part.key}
                label={part.capLabel}
                value={preferences.budgetCaps[part.key]}
                min={part.min}
                max={part.max}
                step={10}
                icon={part.icon}
                displayValue={formatPrice(preferences.budgetCaps[part.key], currency)}
                disabled={isLoading}
                onChange={(value) => onBudgetCapChange(part.key, value)}
              />
            ))}
          </TabsContent>
        </Tabs>

        <div className="grid grid-cols-1 gap-2 min-[430px]:grid-cols-2">
          <Button type="button" variant="outline" onClick={onReset} disabled={isLoading}>
            <RefreshCw className="h-4 w-4" />
            Reset
          </Button>
          <Button type="button" onClick={onRandomize} disabled={isLoading}>
            <Shuffle className="h-4 w-4" />
            Randomize
          </Button>
        </div>
      </div>
    </div>
  );
}

function ProfileSelector({
  profile,
  disabled,
  onProfileChange,
}: {
  profile: BuildProfile;
  disabled?: boolean;
  onProfileChange: (profile: BuildProfile) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
        <Gauge className="h-4 w-4 shrink-0 text-primary" />
        <span className="truncate">Build profile</span>
      </Label>
      <div className="grid grid-cols-2 gap-1 rounded-md bg-secondary/55 p-1 ring-1 ring-border/60 min-[430px]:grid-cols-3" role="group" aria-label="Build profile">
        {profileOptions.map((option) => {
          const isSelected = option.code === profile;

          return (
            <button
              key={option.code}
              type="button"
              className={`rounded px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isSelected ? "bg-background text-foreground shadow-sm ring-1 ring-border/50" : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
              }`}
              aria-pressed={isSelected}
              disabled={disabled}
              title={option.helper}
              onClick={() => onProfileChange(option.code)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="text-xs leading-5 text-muted-foreground">{getProfileOption(profile).helper}</p>
    </div>
  );
}

function StorageModeSelector({
  storageMode,
  disabled,
  onStorageModeChange,
}: {
  storageMode: StorageMode;
  disabled?: boolean;
  onStorageModeChange: (storageMode: StorageMode) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
        <Database className="h-4 w-4 shrink-0 text-primary" />
        <span className="truncate">Storage plan</span>
      </Label>
      <div className="grid grid-cols-3 rounded-md bg-secondary/55 p-1 ring-1 ring-border/60" role="group" aria-label="Storage plan">
        {storageModeOptions.map((option) => {
          const isSelected = option.code === storageMode;

          return (
            <button
              key={option.code}
              type="button"
              className={`rounded px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isSelected ? "bg-background text-foreground shadow-sm ring-1 ring-border/50" : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
              }`}
              aria-pressed={isSelected}
              disabled={disabled}
              title={option.helper}
              onClick={() => onStorageModeChange(option.code)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="text-xs leading-5 text-muted-foreground">{getStorageModeOption(storageMode).helper}</p>
    </div>
  );
}

function CurrencySelector({
  currency,
  disabled,
  onCurrencyChange,
}: {
  currency: CurrencyCode;
  disabled?: boolean;
  onCurrencyChange: (currency: CurrencyCode) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
        <DollarSign className="h-4 w-4 shrink-0 text-primary" />
        <span className="truncate">Currency</span>
      </Label>
      <div className="grid grid-cols-3 rounded-md bg-secondary/55 p-1 ring-1 ring-border/60" role="group" aria-label="Currency">
        {currencyOptions.map((option) => {
          const isSelected = option.code === currency;

          return (
            <button
              key={option.code}
              type="button"
              className={`rounded px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-[380px]:px-3 min-[380px]:text-sm ${
                isSelected ? "bg-background text-foreground shadow-sm ring-1 ring-border/50" : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
              }`}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => onCurrencyChange(option.code)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ControlBlock({
  label,
  value,
  min,
  max,
  step,
  icon: Icon,
  displayValue,
  helper,
  disabled,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  icon: LucideIcon;
  displayValue: string;
  helper?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-md bg-background/45 p-3 ring-1 ring-border/45">
      <div className="grid min-w-0 grid-cols-1 gap-2 min-[430px]:grid-cols-[minmax(0,1fr)_auto] min-[430px]:items-center">
        <Label className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
          <Icon className="h-4 w-4 shrink-0 text-primary" />
          <span className="truncate">{label}</span>
        </Label>
        <span className="w-fit min-w-0 rounded-md bg-card/80 px-2 py-1 text-left font-mono text-xs text-foreground ring-1 ring-border/50 min-[430px]:justify-self-end min-[430px]:text-right">
          {displayValue}
        </span>
      </div>
      <Slider
        aria-label={label}
        value={[value]}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(nextValue) => onChange(nextValue[0])}
      />
      {helper ? <p className="text-xs leading-5 text-muted-foreground">{helper}</p> : null}
    </div>
  );
}

function SummaryStrip({
  isLoading,
  recommendation,
  totalBudget,
  currency,
  hasError,
  onRetry,
}: {
  isLoading: boolean;
  recommendation: Recommendation | null;
  totalBudget: number;
  currency: CurrencyCode;
  hasError: boolean;
  onRetry: () => void;
}) {
  const totalPrice = recommendation?.totalPrice ?? 0;
  const score = recommendation?.compatibilityScore ?? 0;
  const overBudget = totalPrice > totalBudget;
  const budgetDelta = totalBudget - totalPrice;
  const budgetDeltaLabel = budgetDelta >= 0 ? "Headroom" : "Over budget";

  return (
    <div className="cozy-surface premium-card premium-enter min-w-0 overflow-hidden rounded-lg ring-1 ring-border/70 backdrop-blur">
      <div className="grid min-w-0 gap-4 p-4 sm:gap-5 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(340px,520px)] lg:items-center xl:p-6">
        <div className="min-w-0">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-semibold text-primary">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary font-heading text-xs font-bold text-primary-foreground shadow-sm">
                PC
              </span>
              <span>PC Builder</span>
              <Badge variant="secondary">Modern catalog</Badge>
            </div>
            <div className="shrink-0 lg:hidden">
              <ThemeToggle />
            </div>
          </div>
          <h1 className="mt-3 max-w-4xl font-heading text-[1.7rem] font-semibold leading-tight tracking-normal min-[380px]:text-3xl lg:text-4xl">
            Build a PC that feels ready
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Balanced CPU, GPU, board, memory, storage, power, and case choices in one calm workspace.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-4 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
          <Metric icon={DollarSign} label="Total" value={isLoading ? "..." : formatPrice(totalPrice, currency)} tone={overBudget ? "warning" : "default"} />
          <Metric icon={SlidersHorizontal} label="Budget" value={formatPrice(totalBudget, currency)} tone="default" />
          <Metric icon={TrendingUp} label={budgetDeltaLabel} value={isLoading ? "..." : formatPrice(Math.abs(budgetDelta), currency)} tone={budgetDelta >= 0 ? "success" : "warning"} />
          <Metric icon={CheckCircle2} label="Fit" value={isLoading ? "..." : `${score}%`} tone={score >= 90 ? "success" : score >= 70 ? "warning" : "danger"} />
          <div className="hidden lg:flex lg:items-start lg:justify-end">
            <ThemeToggle />
          </div>
        </div>
      </div>

      {hasError ? (
        <div className="mx-5 mb-5 flex flex-col gap-3 rounded-md bg-destructive/10 p-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between">
          <span>Catalog connection failed. Check environment variables or network access.</span>
          <Button type="button" size="sm" variant="outline" onClick={onRetry}>
            Retry
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: "default" | "success" | "warning" | "danger";
}) {
  const toneClass = {
    default: "bg-background/50 text-foreground ring-border/50",
    success: "bg-secondary/75 text-foreground ring-border/60",
    warning: "bg-secondary/70 text-foreground ring-border/60",
    danger: "bg-secondary/75 text-foreground ring-border/60",
  }[tone];

  return (
    <div className={`min-w-0 rounded-lg p-3 shadow-sm ring-1 ${toneClass}`}>
      <div className="flex min-w-0 items-center gap-2 text-xs text-current/70">
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{label}</span>
      </div>
      <div className="mt-2 truncate font-mono text-base font-semibold sm:text-lg">{value}</div>
    </div>
  );
}

function ResultsHeader({
  recommendation,
  currency,
  onCopyBuild,
  copyStatus,
}: {
  recommendation: Recommendation;
  currency: CurrencyCode;
  onCopyBuild: () => void;
  copyStatus: "idle" | "copied" | "error";
}) {
  const selectedCount = recommendation.diagnostics.requiredPartKeys.filter((key) => Boolean(recommendation.build[key])).length;
  const activeCount = recommendation.diagnostics.requiredPartKeys.length;
  const budgetUsage = recommendation.diagnostics.budgetUtilization;
  const budgetProgress = Math.min(budgetUsage, 100);
  const selectedProgress = Math.round((selectedCount / activeCount) * 100);
  const copyLabel = copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy build";
  const profileLabel = getProfileOption(recommendation.diagnostics.profile).label;

  return (
    <div id="recommended-build" className="cozy-surface premium-card premium-enter scroll-mt-20 overflow-hidden rounded-lg ring-1 ring-border/70">
      <div className="grid min-w-0 gap-4 p-4 min-[560px]:grid-cols-[minmax(0,1fr)_auto] min-[560px]:items-center">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-lg font-semibold">Your {profileLabel.toLowerCase()} build</h2>
            <Badge variant={recommendation.compatibilityScore >= 90 ? "default" : "secondary"}>
              {recommendation.compatibilityScore}% compatible
            </Badge>
            <Badge variant="secondary">{recommendation.diagnostics.profileFitScore}% profile fit</Badge>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {selectedCount} of {activeCount} active categories are selected from compatible catalog records.
          </p>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-2 min-[560px]:justify-end">
          <div className="rounded-md bg-background/60 px-3 py-2 text-left ring-1 ring-border/60 min-[560px]:text-right">
            <div className="text-[10px] uppercase text-muted-foreground">Total</div>
            <div className="font-mono text-lg font-semibold">{formatPrice(recommendation.totalPrice, currency)}</div>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={onCopyBuild} aria-live="polite">
            <Copy className="h-4 w-4" />
            {copyLabel}
          </Button>
        </div>
      </div>
      <Separator />
      <div className="grid gap-3 p-4 min-[560px]:grid-cols-3">
        <InsightMeter label="Budget comfort" value={`${budgetUsage}%`} progress={budgetProgress} />
        <InsightMeter label="Part coverage" value={`${selectedCount}/${activeCount}`} progress={selectedProgress} />
        <InsightMeter label="Value score" value={`${recommendation.diagnostics.valueScore}%`} progress={recommendation.diagnostics.valueScore} />
      </div>
      {recommendation.diagnostics.why.length > 0 ? (
        <>
          <Separator />
          <div className="grid gap-2 p-4 text-sm text-muted-foreground sm:grid-cols-2">
            {recommendation.diagnostics.why.map((reason) => (
              <div key={reason} className="rounded-md bg-background/45 p-3 leading-5 ring-1 ring-border/45">
                {reason}
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function InsightMeter({ label, value, progress }: { label: string; value: string; progress: number }) {
  return (
    <div className="rounded-md bg-background/45 p-3 ring-1 ring-border/45">
      <div className="mb-2 flex min-w-0 items-center justify-between gap-2 text-xs">
        <span className="truncate text-muted-foreground">{label}</span>
        <span className="font-mono font-medium text-foreground">{value}</span>
      </div>
      <Progress value={progress} />
    </div>
  );
}

function Issues({ recommendation }: { recommendation: Recommendation }) {
  if (recommendation.issues.length === 0 && recommendation.warnings.length === 0) {
    return (
      <div className="cozy-surface flex items-center gap-2 rounded-lg px-4 py-3 text-sm text-foreground ring-1 ring-border/70">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        This build is compatible and tuned for the {getProfileOption(recommendation.diagnostics.profile).label.toLowerCase()} profile.
      </div>
    );
  }

  return (
    <div className="cozy-surface rounded-lg px-4 py-3 text-sm text-foreground ring-1 ring-border/70">
      <div className="flex items-center gap-2 font-semibold">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Impossible or tight constraints
      </div>
      <ul className="mt-2 grid gap-1">
        {[...recommendation.issues, ...recommendation.warnings].map((issue) => (
          <li key={issue}>{issue}</li>
        ))}
      </ul>
    </div>
  );
}

function ComponentCard({
  definition,
  part,
  isLocked,
  isOptional,
  currency,
  index,
}: {
  definition: PartDefinition;
  part: Scored<AnyPart> | null;
  isLocked: boolean;
  isOptional: boolean;
  currency: CurrencyCode;
  index: number;
}) {
  const Icon = definition.icon;
  const enterStyle = { "--enter-delay": `${index * 45}ms` } as CSSProperties;

  if (!part) {
    return (
      <Card className="cozy-surface premium-enter min-w-0 sm:min-h-[240px]" style={enterStyle}>
        <CardHeader className="pb-3">
          <CardTitle className="flex min-w-0 items-center gap-2 text-base">
            <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{definition.title}</span>
          </CardTitle>
          <CardDescription>{isOptional ? "Skipped by the current profile." : "No compatible part found under the current cap."}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md bg-secondary/70 p-3 text-sm text-foreground ring-1 ring-border/60">
            {isOptional
              ? "Switch storage to SSD + HDD or choose an HDD alternative if you need archive space."
              : `Raise the ${definition.capLabel.toLowerCase()} or loosen dependent compatibility constraints.`}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="cozy-surface premium-card premium-enter group min-w-0 overflow-hidden transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-foreground/15 min-[520px]:min-h-[270px]" style={enterStyle}>
      <CardHeader className="cozy-panel border-b border-border/55 pb-4">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <CardTitle className="flex min-w-0 items-center gap-2 text-base">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-background/70 text-primary ring-1 ring-border/60">
              <Icon className="h-4 w-4" />
            </span>
            <span className="truncate">{definition.title}</span>
          </CardTitle>
          <span className="shrink-0 rounded-md bg-background/70 px-2 py-1 font-mono text-sm font-semibold ring-1 ring-border/55 min-[380px]:text-base">
            {formatPrice(part.price_pln, currency)}
          </span>
        </div>
        <CardDescription className="line-clamp-2 min-h-10 pt-2">
          {definition.name(part)}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 px-4 pb-4 pt-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <ScoreBar score={part.score} />
          <div className="flex shrink-0 flex-wrap justify-end gap-1">
            {isLocked ? <Badge variant="secondary">Chosen</Badge> : null}
            <Badge>Fits</Badge>
          </div>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-2 min-[360px]:grid-cols-2">
          {definition.details(part).map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-md bg-background/48 p-2.5 ring-1 ring-border/35">
              <div className="text-[11px] uppercase text-muted-foreground">{label}</div>
              <div className="mt-1 break-words text-sm font-medium leading-5">{value}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="min-w-[130px] flex-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-muted-foreground">Score</span>
        <span className="font-mono font-medium text-foreground">{score}</span>
      </div>
      <Progress value={score} className="mt-2 h-1.5" />
    </div>
  );
}

function AlternativesPanel({
  recommendation,
  currency,
  onSelectPart,
}: {
  recommendation: Recommendation;
  currency: CurrencyCode;
  onSelectPart: (key: PartKey, id: number) => void;
}) {
  return (
    <div className="cozy-surface premium-card premium-enter min-w-0 overflow-hidden rounded-lg ring-1 ring-border/70">
      <div className="cozy-panel border-b border-border/60 p-4 sm:p-5">
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-2">
              <Fan className="h-4 w-4 shrink-0 text-primary" />
              <h2 className="truncate font-heading text-lg font-semibold">Swap options</h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Nearby choices for each part when you want to nudge the build.</p>
          </div>
          <Badge variant="secondary" className="w-fit">
            Grouped by type
          </Badge>
        </div>
      </div>
      <div className="grid gap-3 p-3 min-[520px]:grid-cols-2 min-[380px]:p-4 xl:gap-4 2xl:grid-cols-4">
        {partDefinitions.map((definition) => {
          const alternatives = getAlternatives(recommendation, definition.key);
          const selected = getBuildPart(recommendation, definition.key);

          return (
            <section key={definition.key} className="flex min-w-0 flex-col gap-2 rounded-md bg-background/45 p-3 ring-1 ring-border/45">
              <div className="flex min-w-0 items-center justify-between gap-3">
                <h3 className="text-sm font-semibold">{definition.title}</h3>
                <span className="shrink-0 text-xs text-muted-foreground">{alternatives.length} options</span>
              </div>
              {alternatives.length > 0 ? (
                <div className="grid gap-2">
                  {alternatives.map((part) => (
                    <button
                      key={part.id}
                      type="button"
                      className="min-w-0 rounded-md bg-card/85 p-3 text-left ring-1 ring-border/55 transition-[background-color,box-shadow,border-color] hover:bg-background/75 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      onClick={() => onSelectPart(definition.key, part.id)}
                    >
                      <div className="flex min-w-0 items-start justify-between gap-2">
                        <div className="line-clamp-2 text-sm font-medium">{definition.name(part)}</div>
                        <Badge className="shrink-0">Use</Badge>
                      </div>
                      <div className="mt-2 flex min-w-0 flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span>{formatPrice(part.price_pln, currency)}</span>
                        <span className="shrink-0">{selected ? formatPriceDelta(part.price_pln - selected.price_pln, currency) : "No base"}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-md bg-background/70 p-3 text-sm text-muted-foreground ring-1 ring-border/55">
                  No extra compatible alternatives for the current cap.
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function MobileStickySummary({
  recommendation,
  currency,
}: {
  recommendation: Recommendation;
  currency: CurrencyCode;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-card/95 p-2 shadow-lg backdrop-blur-xl min-[380px]:p-3 lg:hidden">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-2 min-[380px]:gap-3">
        <div className="min-w-0">
          <div className="text-[11px] uppercase text-muted-foreground">Current build</div>
          <div className="truncate font-mono text-sm font-semibold text-foreground">
            {formatPrice(recommendation.totalPrice, currency)}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Badge variant={recommendation.compatibilityScore >= 90 ? "default" : "secondary"}>{recommendation.compatibilityScore}%</Badge>
          <Button type="button" size="sm" className="px-2 min-[380px]:px-3" asChild>
            <a href="#recommended-build">View build</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="grid min-w-0 content-start gap-3 min-[520px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Card key={index} className="cozy-surface min-w-0 min-[520px]:min-h-[240px]">
          <CardHeader className="flex flex-col gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-4/5" />
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Skeleton className="h-8 w-28" />
            <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
              {Array.from({ length: 4 }).map((__, itemIndex) => (
                <Skeleton key={itemIndex} className="h-14" />
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="cozy-surface rounded-lg p-6 ring-1 ring-destructive/30">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-destructive" />
        <div>
          <h2 className="text-lg font-semibold">Catalog connection failed</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{message}</p>
          <Button type="button" className="mt-4" onClick={onRetry}>
            Retry catalog load
          </Button>
        </div>
      </div>
    </div>
  );
}

function EmptyCatalogState() {
  return (
    <div className="cozy-surface rounded-lg p-6 ring-1 ring-border/60">
      <div className="flex items-start gap-3">
        <Database className="mt-1 h-5 w-5 shrink-0 text-primary" />
        <div>
          <h2 className="text-lg font-semibold">No catalog data found</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            At least one catalog category is empty, so a complete build cannot be generated yet.
          </p>
        </div>
      </div>
    </div>
  );
}
