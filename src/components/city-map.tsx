"use client";

import type { Map as MapInstance, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";
import { BAKU, type LngLat } from "@/lib/geo";
import { mapStyle } from "@/lib/map-style";
import { cx, Divider, Icon } from "./ui";

export type MapPoint = { id: string; label: string; at: LngLat };

type Props = {
  className: string;
  points?: MapPoint[];
  selected?: string;
  onSelect?: (id: string) => void;
  center?: LngLat;
  zoom?: number;
  /** Bütün nişanlar görünsün deyə kənar boşluqları (px). Verilsə, center və zoom nəzərə alınmır. */
  fit?: { top: number; right: number; bottom: number; left: number };
  /** İstifadəçinin mövqeyi (yalnız icazə verildikdə). */
  user?: LngLat | null;
  onLocate?: () => void;
  /** Sürüşdürülən ünvan nişanı. */
  pin?: LngLat;
  onPin?: (at: LngLat) => void;
  /** Siçan təkəri ilə böyütmə; səhifə içindəki kiçik xəritələrdə bağlıdır. */
  wheelZoom?: boolean;
  children?: ReactNode;
};

const NONE: MapPoint[] = [];
const locale = {
  "Map.Title": "Xəritə",
  "Marker.Title": "Xəritə nişanı",
  "AttributionControl.ToggleAttribution": "Xəritə mənbəyi",
  "CooperativeGesturesHandler.WindowsHelpText": "Xəritəni böyütmək üçün Ctrl + təkər istifadə et",
  "CooperativeGesturesHandler.MacHelpText": "Xəritəni böyütmək üçün ⌘ + təkər istifadə et",
  "CooperativeGesturesHandler.MobileHelpText": "Xəritəni iki barmaqla sürüşdür",
};
const pill = "flex h-10 min-w-[58px] cursor-pointer items-center justify-center rounded-[30px] px-3 text-[15px]/[21px] font-bold text-white";

/** Ekranda bir-birini örtən nişanları birləşdirir. */
function cluster(map: MapInstance, points: MapPoint[]) {
  const groups: { x: number; y: number; items: MapPoint[] }[] = [];
  for (const p of points) {
    const { x, y } = map.project(p.at);
    const near = groups.find((g) => Math.abs(g.x - x) < 58 && Math.abs(g.y - y) < 42);
    if (near) near.items.push(p);
    else groups.push({ x, y, items: [p] });
  }
  return groups.map((g) => g.items);
}

export function CityMap({ className, points = NONE, selected, onSelect, center = BAKU, zoom = 12, fit, user, onLocate, pin, onPin, wheelZoom, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const lib = useRef<typeof import("maplibre-gl") | null>(null);
  const [map, setMap] = useState<MapInstance | null>(null);
  const [failed, setFailed] = useState(false);

  const create = useEffectEvent((ml: typeof import("maplibre-gl"), container: HTMLElement) => {
    lib.current = ml;
    ml.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs"); // scripts/copy-map-worker.mjs köçürür
    const touch = matchMedia("(pointer: coarse)").matches;
    const m = new ml.Map({
      container, style: mapStyle, center: pin ?? center, zoom, minZoom: 5, maxZoom: 18, locale,
      dragRotate: false, pitchWithRotate: false, touchPitch: false,
      cooperativeGestures: touch || !wheelZoom,
      attributionControl: { compact: true },
    });
    if (fit && points.length) {
      const bounds = new ml.LngLatBounds();
      points.forEach((p) => bounds.extend(p.at));
      m.fitBounds(bounds, { padding: fit, maxZoom: 15, animate: false });
    }
    m.touchZoomRotate.disableRotation();
    m.on("click", (e) => onPin?.([e.lngLat.lng, e.lngLat.lat]));
    setMap(m);
    return m;
  });

  // Xəritə yalnız ekrana yaxınlaşanda yüklənir.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let live = true;
    let made: MapInstance | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      import("maplibre-gl")
        .then((ml) => { if (live) made = create(ml, el); })
        .catch(() => { if (live) setFailed(true); });
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
      made?.remove();
      setMap(null);
    };
  }, []);

  const select = useEffectEvent((id: string) => onSelect?.(id));
  useEffect(() => {
    const ml = lib.current;
    if (!map || !ml) return;
    let markers: Marker[] = [];
    const draw = () => {
      markers.forEach((m) => m.remove());
      markers = cluster(map, points).map((items) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = cx(pill, items.some((p) => p.id === selected) ? "z-10 bg-orange" : "bg-blue");
        el.textContent = String(items.length);
        const label = items.length > 1 ? `Bu ərazidə ${items.length} vakansiya` : items[0].label;
        el.title = label;
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          if (items.length === 1) return select(items[0].id);
          const bounds = new ml.LngLatBounds();
          items.forEach((p) => bounds.extend(p.at));
          map.fitBounds(bounds, { padding: 90, maxZoom: 16 });
        });
        const marker = new ml.Marker({ element: el }).setLngLat(items[0].at).addTo(map);
        el.setAttribute("aria-label", label);
        return marker;
      });
    };
    draw();
    map.on("zoomend", draw);
    map.on("resize", draw);
    return () => {
      map.off("zoomend", draw);
      map.off("resize", draw);
      markers.forEach((m) => m.remove());
    };
  }, [map, points, selected]);

  const [userLng, userLat] = user ?? [];
  useEffect(() => {
    if (!map || !lib.current || userLng === undefined || userLat === undefined) return;
    const el = document.createElement("span");
    el.className = "size-[18px] rounded-full border-[3px] border-white bg-blue";
    const marker = new lib.current.Marker({ element: el }).setLngLat([userLng, userLat]).addTo(map);
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", "Cari mövqeyin");
    map.easeTo({ center: [userLng, userLat], zoom: Math.max(map.getZoom(), 12) });
    return () => { marker.remove(); };
  }, [map, userLng, userLat]);

  const movePin = useEffectEvent((at: LngLat) => onPin?.(at));
  const [pinLng, pinLat] = pin ?? [];
  useEffect(() => {
    if (!map || !lib.current || pinLng === undefined || pinLat === undefined) return;
    const marker = new lib.current.Marker({ color: "#d96e37", draggable: true }).setLngLat([pinLng, pinLat]).addTo(map);
    marker.getElement().setAttribute("aria-label", "İş yerinin nişanı");
    marker.on("dragend", () => { const p = marker.getLngLat(); movePin([p.lng, p.lat]); });
    if (!map.getBounds().contains([pinLng, pinLat])) map.easeTo({ center: [pinLng, pinLat] });
    return () => { marker.remove(); };
  }, [map, pinLng, pinLat]);

  const zoomBtn = "flex h-[35px] w-11 items-center justify-center text-[25px]/[35px] font-medium";
  return (
    <div className={cx("relative isolate w-full shrink-0 overflow-hidden rounded-2xl bg-[#f3eedd]", className)}>
      <div ref={box} className="absolute! inset-0 font-sans!" />
      {failed && <p role="alert" className="absolute inset-0 flex items-center justify-center p-6 text-center text-[14px]/[20px] text-muted">Xəritə yüklənmədi. Səhifəni yenilə.</p>}
      <div className="absolute top-3.5 right-3.5 z-10 flex h-[88px] w-11 flex-col items-center rounded-[10px] bg-white">
        <button type="button" aria-label="Yaxınlaşdır" className={zoomBtn} onClick={() => map?.zoomIn()}>+</button>
        <Divider />
        <button type="button" aria-label="Uzaqlaşdır" className={zoomBtn} onClick={() => map?.zoomOut()}>−</button>
      </div>
      {onLocate && (
        <button type="button" aria-label="Mövqeyimi göstər" onClick={onLocate} className="absolute top-[112px] right-3.5 z-10 flex size-11 items-center justify-center rounded-[10px] bg-white">
          <Icon name="location" size={22} />
        </button>
      )}
      {children}
    </div>
  );
}
