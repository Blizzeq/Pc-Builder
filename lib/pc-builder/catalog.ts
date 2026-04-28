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

type CatalogTable<T> = {
  table: string;
  key: keyof Catalog;
  order: string;
};

const catalogTables: CatalogTable<unknown>[] = [
  { table: "pc_builder_processors", key: "processors", order: "price_pln" },
  { table: "pc_builder_graphics_cards", key: "graphicsCards", order: "price_pln" },
  { table: "pc_builder_motherboards", key: "motherboards", order: "price_pln" },
  { table: "pc_builder_ram_kits", key: "ramKits", order: "price_pln" },
  { table: "pc_builder_power_supplies", key: "powerSupplies", order: "price_pln" },
  { table: "pc_builder_ssds", key: "ssds", order: "price_pln" },
  { table: "pc_builder_hdds", key: "hdds", order: "price_pln" },
  { table: "pc_builder_cases", key: "cases", order: "price_pln" },
];

export async function fetchCatalog(): Promise<Catalog> {
  const supabase = getSupabaseBrowserClient();

  const results = await Promise.all(
    catalogTables.map(async ({ table, key, order }) => {
      const { data, error } = await supabase.from(table).select("*").order(order, { ascending: true });

      if (error) {
        throw new Error(`Could not load ${table}: ${error.message}`);
      }

      return [key, data ?? []] as const;
    })
  );

  const catalog = Object.fromEntries(results) as Catalog;

  return {
    processors: catalog.processors as Processor[],
    graphicsCards: catalog.graphicsCards as GraphicsCard[],
    motherboards: catalog.motherboards as Motherboard[],
    ramKits: catalog.ramKits as RamKit[],
    powerSupplies: catalog.powerSupplies as PowerSupply[],
    ssds: catalog.ssds as Ssd[],
    hdds: catalog.hdds as Hdd[],
    cases: catalog.cases as PcCase[],
  };
}
