"use client";

import { useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  CircuitBoard,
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
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchCatalog } from "@/lib/pc-builder/catalog";
import {
  defaultPreferences,
  getRandomPreferences,
  getRecommendation,
} from "@/lib/pc-builder/recommendation";
import type { Catalog, PartKey, Preferences, Recommendation, Scored } from "@/lib/pc-builder/types";

type AnyPart = Record<string, string | number | boolean> & {
  id: number;
  manufacturer: string;
  price_pln: number;
  score: number;
};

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
      ["CUDA", String(part.cuda_cores)],
      ["PSU need", `${part.recommended_psu_watts} W`],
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
      ["Capacity", `${part.capacity_gb} GB`],
      ["Speed", `${part.clock_mhz} MHz`],
      ["Latency", `CL${part.latency_cl}`],
      ["Sticks", String(part.sticks)],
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
      ["Performance", `${part.performance_score}/3`],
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
    helper: "Prioritizes CPU boost, GPU CUDA cores, ray tracing, and fast storage.",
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

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value);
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

export function PcBuilderApp() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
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
    return getRecommendation(catalog, preferences);
  }, [catalog, preferences]);

  const updatePreference = (key: keyof Omit<Preferences, "budgetCaps">, value: number) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));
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

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="mx-auto grid w-full max-w-[1480px] min-w-0 gap-4 px-3 py-4 sm:px-6 lg:px-8">
        <SummaryStrip
          isLoading={isLoading}
          recommendation={recommendation}
          totalBudget={preferences.totalBudget}
          onRetry={loadCatalog}
          hasError={Boolean(error)}
        />

        <section className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
          <main className="order-2 flex min-w-0 flex-col gap-4 xl:order-1">

            {isLoading ? <LoadingState /> : null}
            {!isLoading && error ? <ErrorState message={error} onRetry={loadCatalog} /> : null}
            {!isLoading && !error && catalog && !hasCatalogData(catalog) ? <EmptyCatalogState /> : null}

            {!isLoading && !error && recommendation ? (
              <>
                <Issues recommendation={recommendation} />
                <ResultsHeader recommendation={recommendation} />
                <section className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                  <div className="grid min-w-0 content-start gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                    {partDefinitions.map((part) => (
                      <ComponentCard
                        key={part.key}
                        definition={part}
                        part={getBuildPart(recommendation, part.key)}
                      />
                    ))}
                  </div>
                  <AlternativesPanel recommendation={recommendation} />
                </section>
              </>
            ) : null}
          </main>

          <aside className="order-1 min-w-0 xl:sticky xl:top-20 xl:self-start">
            <ConfiguratorPanel
              preferences={preferences}
              isLoading={isLoading}
              onPreferenceChange={updatePreference}
              onBudgetCapChange={updateBudgetCap}
              onReset={() => setPreferences(defaultPreferences)}
              onRandomize={() => setPreferences(getRandomPreferences())}
            />
          </aside>
        </section>
      </div>
    </div>
  );
}

function ConfiguratorPanel({
  preferences,
  isLoading,
  onPreferenceChange,
  onBudgetCapChange,
  onReset,
  onRandomize,
}: {
  preferences: Preferences;
  isLoading: boolean;
  onPreferenceChange: (key: keyof Omit<Preferences, "budgetCaps">, value: number) => void;
  onBudgetCapChange: (key: PartKey, value: number) => void;
  onReset: () => void;
  onRandomize: () => void;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-lg bg-card shadow-sm ring-1 ring-border/70">
      <div className="border-b border-border/70 bg-muted/60 p-4">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <SlidersHorizontal className="h-4 w-4 shrink-0" />
              <span className="truncate">Configuration</span>
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-normal">Build controls</h2>
          </div>
          <div className="rounded-md bg-background px-2 py-1 text-right ring-1 ring-border/60">
            <div className="text-[10px] uppercase text-muted-foreground">Budget</div>
            <div className="font-mono text-sm font-semibold">{formatPrice(preferences.totalBudget)}</div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-4">
        <ControlBlock
          label="Total build budget"
          value={preferences.totalBudget}
          min={2500}
          max={16000}
          step={100}
          icon={DollarSign}
          displayValue={formatPrice(preferences.totalBudget)}
          disabled={isLoading}
          onChange={(value) => onPreferenceChange("totalBudget", value)}
        />

        <Tabs defaultValue="priorities" className="min-w-0">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="priorities">Priorities</TabsTrigger>
            <TabsTrigger value="caps">Caps</TabsTrigger>
          </TabsList>
          <TabsContent value="priorities" className="mt-4 space-y-4">
            <div>
              <h3 className="text-sm font-semibold">Priority sliders</h3>
              <p className="text-xs leading-5 text-muted-foreground">Relative weights for the recommendation engine.</p>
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
          <TabsContent value="caps" className="mt-4 space-y-4">
            <div>
              <h3 className="text-sm font-semibold">Component caps</h3>
              <p className="text-xs leading-5 text-muted-foreground">Hard price ceilings for each part category.</p>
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
                displayValue={formatPrice(preferences.budgetCaps[part.key])}
                disabled={isLoading}
                onChange={(value) => onBudgetCapChange(part.key, value)}
              />
            ))}
          </TabsContent>
        </Tabs>

        <div className="grid grid-cols-2 gap-2">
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
    <div className="min-w-0 space-y-2">
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <Label className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
          <Icon className="h-4 w-4 shrink-0 text-primary" />
          <span className="truncate">{label}</span>
        </Label>
        <span className="min-w-0 rounded-md bg-muted px-2 py-1 text-right font-mono text-xs text-foreground ring-1 ring-border/60">
          {displayValue}
        </span>
      </div>
      <Slider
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
  hasError,
  onRetry,
}: {
  isLoading: boolean;
  recommendation: Recommendation | null;
  totalBudget: number;
  hasError: boolean;
  onRetry: () => void;
}) {
  const totalPrice = recommendation?.totalPrice ?? 0;
  const score = recommendation?.compatibilityScore ?? 0;
  const overBudget = totalPrice > totalBudget;

  return (
    <div className="min-w-0 overflow-hidden rounded-lg bg-card shadow-sm ring-1 ring-border/70">
      <div className="grid min-w-0 gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center sm:p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-primary">
            <Cpu className="h-4 w-4 shrink-0" />
            <span>PC Builder</span>
            <span className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
              Live Supabase catalog
            </span>
          </div>
          <h1 className="mt-2 max-w-4xl text-2xl font-semibold tracking-normal sm:text-3xl lg:text-4xl">
            Compatible parts, ranked by your priorities
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Catalog data is isolated in Supabase tables with the <span className="font-mono">pc_builder_*</span> prefix.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-3 gap-2">
          <Metric label="Total price" value={isLoading ? "..." : formatPrice(totalPrice)} tone={overBudget ? "warning" : "default"} />
          <Metric label="Budget" value={formatPrice(totalBudget)} tone="default" />
          <Metric label="Compatibility" value={isLoading ? "..." : `${score}%`} tone={score >= 90 ? "success" : score >= 70 ? "warning" : "danger"} />
        </div>
      </div>

      {hasError ? (
        <div className="mx-4 mb-4 flex flex-col gap-3 rounded-md bg-destructive/10 p-3 text-sm text-destructive sm:mx-5 sm:flex-row sm:items-center sm:justify-between">
          <span>Catalog connection failed. Check Supabase env vars or network access.</span>
          <Button type="button" size="sm" variant="outline" onClick={onRetry}>
            Retry
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone: "default" | "success" | "warning" | "danger" }) {
  const toneClass = {
    default: "bg-muted text-foreground",
    success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    warning: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
    danger: "bg-destructive/10 text-destructive",
  }[tone];

  return (
    <div className={`min-w-0 rounded-lg p-2.5 sm:p-3 ${toneClass}`}>
      <div className="text-xs text-current/70">{label}</div>
      <div className="mt-1 truncate font-mono text-sm font-semibold sm:text-lg">{value}</div>
    </div>
  );
}

function ResultsHeader({ recommendation }: { recommendation: Recommendation }) {
  const selectedCount = Object.values(recommendation.build).filter(Boolean).length;

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-lg bg-muted/60 p-4 ring-1 ring-border/60 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 className="text-lg font-semibold">Recommended build</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {selectedCount} of {partDefinitions.length} parts selected from compatible Supabase records.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge tone="default">{formatPrice(recommendation.totalPrice)}</Badge>
        <Badge tone={recommendation.compatibilityScore >= 90 ? "success" : "warning"}>
          {recommendation.compatibilityScore}% compatible
        </Badge>
      </div>
    </div>
  );
}

function Issues({ recommendation }: { recommendation: Recommendation }) {
  if (recommendation.issues.length === 0 && recommendation.warnings.length === 0) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        Current build is compatible with all enforced constraints.
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-amber-500/15 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-500/25 dark:text-amber-200">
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

function ComponentCard({ definition, part }: { definition: PartDefinition; part: Scored<AnyPart> | null }) {
  const Icon = definition.icon;

  if (!part) {
    return (
      <Card className="min-w-0 bg-card sm:min-h-[240px]">
        <CardHeader className="pb-3">
          <CardTitle className="flex min-w-0 items-center gap-2 text-base">
            <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{definition.title}</span>
          </CardTitle>
          <CardDescription>No compatible part found under the current cap.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md bg-amber-500/15 p-3 text-sm text-amber-900 dark:text-amber-200">
            Raise the {definition.capLabel.toLowerCase()} or loosen dependent compatibility constraints.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="min-w-0 bg-card transition-colors hover:bg-accent/40 sm:min-h-[240px]">
      <CardHeader className="pb-3">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="flex min-w-0 items-center gap-2 text-base">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <span className="truncate">{definition.title}</span>
            </CardTitle>
            <CardDescription className="mt-2 line-clamp-2 min-h-10">
              {definition.name(part)}
            </CardDescription>
          </div>
          <Badge tone="success">Score {part.score}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <span className="min-w-0 font-mono text-xl font-semibold sm:text-2xl">{formatPrice(part.price_pln)}</span>
          <Badge tone="default">Compatible</Badge>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-2">
          {definition.details(part).map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-md bg-muted p-2">
              <div className="text-[11px] uppercase text-muted-foreground">{label}</div>
              <div className="mt-1 truncate text-sm font-medium">{value}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AlternativesPanel({ recommendation }: { recommendation: Recommendation }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-lg bg-muted/70 shadow-sm ring-1 ring-border/60">
      <div className="border-b border-border/70 p-4">
        <div className="flex min-w-0 items-center gap-2">
          <Fan className="h-4 w-4 shrink-0 text-primary" />
          <h2 className="truncate text-lg font-semibold">Alternatives</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Closest compatible swaps for the selected constraints.</p>
      </div>
      <div className="grid gap-4 p-4">
        {partDefinitions.map((definition) => {
          const alternatives = getAlternatives(recommendation, definition.key);
          const selected = getBuildPart(recommendation, definition.key);

          return (
            <section key={definition.key} className="space-y-2">
              <div className="flex min-w-0 items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">{definition.title}</h3>
                <span className="shrink-0 text-xs text-muted-foreground">{alternatives.length} options</span>
              </div>
              {alternatives.length > 0 ? (
                <div className="grid gap-2">
                  {alternatives.map((part) => (
                    <div key={part.id} className="min-w-0 rounded-md bg-background p-3 ring-1 ring-border/60">
                      <div className="line-clamp-1 text-sm font-medium">{definition.name(part)}</div>
                      <div className="mt-2 flex min-w-0 items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span>{formatPrice(part.price_pln)}</span>
                        <span className="shrink-0">{selected ? formatPrice(part.price_pln - selected.price_pln) : "No base"}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-md bg-background p-3 text-sm text-muted-foreground ring-1 ring-border/60">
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

function Badge({ tone, children }: { tone: "default" | "success" | "warning" | "danger"; children: React.ReactNode }) {
  const toneClass = {
    default: "bg-primary/10 text-primary",
    success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    warning: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
    danger: "bg-destructive/10 text-destructive",
  }[tone];

  return <span className={`inline-flex shrink-0 rounded-md px-2 py-1 text-xs font-medium ${toneClass}`}>{children}</span>;
}

function LoadingState() {
  return (
    <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="grid min-w-0 content-start gap-3 sm:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 8 }).map((_, index) => (
          <Card key={index} className="min-w-0 bg-card sm:min-h-[240px]">
            <CardHeader className="space-y-3">
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="h-8 w-28 animate-pulse rounded bg-muted" />
              <div className="grid grid-cols-2 gap-2">
                {Array.from({ length: 4 }).map((__, itemIndex) => (
                  <div key={itemIndex} className="h-14 animate-pulse rounded bg-muted" />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="min-h-[420px] animate-pulse rounded-lg bg-muted" />
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="rounded-lg bg-card p-6 ring-1 ring-destructive/30">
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
    <div className="rounded-lg bg-card p-6 ring-1 ring-border/60">
      <div className="flex items-start gap-3">
        <Database className="mt-1 h-5 w-5 shrink-0 text-primary" />
        <div>
          <h2 className="text-lg font-semibold">No catalog data found</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Supabase responded, but at least one <span className="font-mono">pc_builder_*</span> catalog table is empty.
          </p>
        </div>
      </div>
    </div>
  );
}
