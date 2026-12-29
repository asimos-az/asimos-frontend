import type { StyleSpecification } from "maplibre-gl";

type Layer = StyleSpecification["layers"][number];

const c = { land: "#f3eedd", old: "#f8ecd9", block: "#cacaca", park: "#a5bbae", water: "#c0dff2", road: "#ffffff", edge: "#a3a3a0", ink: "#17233b", muted: "#657086" };
const src = { source: "osm" } as const;
const width = (z11: number, z14: number, z18: number) => ["interpolate", ["exponential", 1.5], ["zoom"], 11, z11, 14, z14, 18, z18] as never;
const name = ["coalesce", ["get", "name:az"], ["get", "name:latin"], ["get", "name"]] as never;

const roads: { id: string; classes: string[]; minzoom: number; size: [number, number, number] }[] = [
  { id: "service", classes: ["service", "track"], minzoom: 15, size: [0, 1, 8] },
  { id: "minor", classes: ["minor"], minzoom: 12.5, size: [0.4, 3, 18] },
  { id: "middle", classes: ["tertiary", "secondary"], minzoom: 10, size: [0.8, 4.5, 24] },
  { id: "main", classes: ["primary", "trunk", "motorway"], minzoom: 6, size: [1.6, 6, 30] },
];
const roadLayer = (r: (typeof roads)[number], casing: boolean): Layer => ({
  id: `road-${r.id}${casing ? "-edge" : ""}`,
  type: "line",
  ...src,
  "source-layer": "transportation",
  minzoom: r.minzoom,
  filter: ["all", ["match", ["get", "class"], r.classes, true, false], ["!=", ["get", "brunnel"], "tunnel"]] as never,
  layout: { "line-cap": "round", "line-join": "round" },
  paint: { "line-color": casing ? c.edge : c.road, "line-width": casing ? width(r.size[0] + 0.6, r.size[1] + 1.4, r.size[2] + 2) : width(...r.size) },
});
const fill = (id: string, layer: string, color: string, filter?: unknown): Layer => ({
  id, type: "fill", ...src, "source-layer": layer, ...(filter ? { filter: filter as never } : {}), paint: { "fill-color": color },
});

/** Figma-dakı xəritə rəngləri, OpenStreetMap məlumatı üzərində (OpenFreeMap, açar tələb etmir). */
export const mapStyle: StyleSpecification = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: { osm: { type: "vector", url: "https://tiles.openfreemap.org/planet" } },
  layers: [
    { id: "land", type: "background", paint: { "background-color": c.land } },
    fill("block", "landuse", c.block, ["match", ["get", "class"], ["industrial", "commercial", "railway", "military", "hospital", "university", "college", "stadium", "bus_station"], true, false]),
    fill("retail", "landuse", c.old, ["==", ["get", "class"], "retail"]),
    fill("green", "landcover", c.park, ["match", ["get", "class"], ["grass", "wood"], true, false]),
    fill("park", "park", c.park),
    fill("cemetery", "landuse", c.park, ["==", ["get", "class"], "cemetery"]),
    fill("water", "water", c.water, ["!=", ["get", "brunnel"], "tunnel"]),
    { ...fill("building", "building", "#e8e0cb"), minzoom: 15 } as Layer,
    fill("pier", "transportation", c.block, ["all", ["==", ["get", "class"], "pier"], ["==", ["geometry-type"], "Polygon"]]),
    { id: "rail", type: "line", ...src, "source-layer": "transportation", minzoom: 12, filter: ["==", ["get", "class"], "rail"], paint: { "line-color": c.edge, "line-width": 1 } },
    ...roads.map((r) => roadLayer(r, true)),
    ...roads.map((r) => roadLayer(r, false)),
    {
      id: "road-name", type: "symbol", ...src, "source-layer": "transportation_name", minzoom: 14,
      layout: { "symbol-placement": "line", "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": 11 },
      paint: { "text-color": c.muted, "text-halo-color": "#fff", "text-halo-width": 1.5 },
    },
    {
      id: "place", type: "symbol", ...src, "source-layer": "place", filter: ["match", ["get", "class"], ["city", "town", "village", "suburb"], true, false],
      layout: { "text-field": name, "text-font": ["Noto Sans Bold"], "text-size": 13, "text-max-width": 8 },
      paint: { "text-color": c.ink, "text-halo-color": c.land, "text-halo-width": 1.6 },
    },
  ],
};
