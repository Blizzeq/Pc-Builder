import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  Catalog,
  GraphicsCard,
  Hdd,
  Motherboard,
  PcCase,
  PowerSupply,
  Processor,
  RamKit,
  Ssd,
} from "./types";
import { catalogExtensions } from "./catalog-extensions";

type CatalogTable = {
  table: string;
  key: keyof Catalog;
  order: string;
  columns: string;
};

const catalogTables: CatalogTable[] = [
  {
    table: "pc_builder_processors",
    key: "processors",
    order: "price_pln",
    columns: "id,manufacturer,name,socket,cores,base_clock_ghz,boost_clock_ghz,integrated_graphics,unlocked_multiplier,power_watts,price_pln",
  },
  {
    table: "pc_builder_graphics_cards",
    key: "graphicsCards",
    order: "price_pln",
    columns: "id,manufacturer,chipset,ray_tracing,vram_gb,memory_type,clock_mhz,cuda_cores,recommended_psu_watts,warranty_months,price_pln",
  },
  {
    table: "pc_builder_motherboards",
    key: "motherboards",
    order: "price_pln",
    columns: "id,manufacturer,model,socket,memory_type,ram_slots,sata_ports,form_factor,price_pln,size_rank",
  },
  {
    table: "pc_builder_ram_kits",
    key: "ramKits",
    order: "price_pln",
    columns: "id,manufacturer,model,clock_mhz,latency_cl,sticks,price_pln,capacity_gb",
  },
  {
    table: "pc_builder_power_supplies",
    key: "powerSupplies",
    order: "price_pln",
    columns: "id,manufacturer,name,certification,wattage,standard,efficiency,price_pln",
  },
  {
    table: "pc_builder_ssds",
    key: "ssds",
    order: "price_pln",
    columns: "id,manufacturer,name,drive_type,capacity_gb,price_pln,performance_score",
  },
  {
    table: "pc_builder_hdds",
    key: "hdds",
    order: "price_pln",
    columns: "id,manufacturer,name,drive_type,capacity_tb,price_pln,rpm",
  },
  {
    table: "pc_builder_cases",
    key: "cases",
    order: "price_pln",
    columns: "id,manufacturer,name,form_factor,price_pln,included_fans,lighting,max_fans,glass_panel,size_rank",
  },
];

type PricedPart = {
  price_pln: number;
};

function identityKey(...values: Array<string | number | boolean | null | undefined>) {
  return values
    .filter((value) => value !== null && value !== undefined && String(value).trim().length > 0)
    .map((value) => String(value).trim().toLowerCase())
    .join("|");
}

const motherboardCorrections: Record<string, Partial<Motherboard>> = {
  [identityKey("Gigabyte", "B650E Aorus Master", "AM5")]: {
    price_pln: 1699,
  },
};

function applyCatalogCorrections<T>(baseRows: T[], getKey: (row: T) => string, corrections: Record<string, Partial<T>>) {
  return baseRows.map((row) => ({
    ...row,
    ...corrections[getKey(row)],
  }));
}

function mergeCatalogRows<T extends PricedPart>(baseRows: T[], extensionRows: T[], getKey: (row: T) => string) {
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

export async function fetchCatalog(): Promise<Catalog> {
  const supabase = getSupabaseBrowserClient();

  const results = await Promise.all(
    catalogTables.map(async ({ table, key, order, columns }) => {
      const { data, error } = await supabase.from(table).select(columns).order(order, { ascending: true });

      if (error) {
        throw new Error(`Could not load ${table}: ${error.message}`);
      }

      return [key, data ?? []] as const;
    })
  );

  const catalog = Object.fromEntries(results) as unknown as Catalog;
  const correctedMotherboards = applyCatalogCorrections(
    catalog.motherboards as Motherboard[],
    (row) => identityKey(row.manufacturer, row.model, row.socket),
    motherboardCorrections
  );

  return {
    processors: mergeCatalogRows(catalog.processors as Processor[], catalogExtensions.processors, (row) =>
      identityKey(row.manufacturer, row.name, row.socket)
    ),
    graphicsCards: mergeCatalogRows(catalog.graphicsCards as GraphicsCard[], catalogExtensions.graphicsCards, (row) =>
      identityKey(row.manufacturer, row.chipset, row.vram_gb)
    ),
    motherboards: mergeCatalogRows(correctedMotherboards, catalogExtensions.motherboards, (row) =>
      identityKey(row.manufacturer, row.model, row.socket)
    ),
    ramKits: mergeCatalogRows(catalog.ramKits as RamKit[], catalogExtensions.ramKits, (row) =>
      identityKey(row.manufacturer, row.model, row.memory_type, row.capacity_gb, row.clock_mhz, row.latency_cl)
    ),
    powerSupplies: mergeCatalogRows(catalog.powerSupplies as PowerSupply[], catalogExtensions.powerSupplies, (row) =>
      identityKey(row.manufacturer, row.name, row.wattage)
    ),
    ssds: mergeCatalogRows(catalog.ssds as Ssd[], catalogExtensions.ssds, (row) =>
      identityKey(row.manufacturer, row.name, row.capacity_gb)
    ),
    hdds: mergeCatalogRows(catalog.hdds as Hdd[], catalogExtensions.hdds, (row) =>
      identityKey(row.manufacturer, row.name, row.capacity_tb)
    ),
    cases: mergeCatalogRows(catalog.cases as PcCase[], catalogExtensions.cases, (row) =>
      identityKey(row.manufacturer, row.name, row.form_factor)
    ),
  };
}
