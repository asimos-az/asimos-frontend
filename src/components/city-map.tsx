"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cx, Divider } from "./ui";

const markers = [
  { count: 12, left: "30%", top: "22%" },
  { count: 8, left: "57%", top: "19%" },
  { count: 24, left: "43%", top: "42%" },
  { count: 5, left: "66%", top: "50%" },
  { count: 7, left: "23%", top: "66%" },
  { count: 3, left: "12%", top: "36%", corner: true },
];

export function CityMap({ className, withMarkers = true, sizes, children }: { className: string; withMarkers?: boolean; sizes: string; children?: ReactNode }) {
  const [zoom, setZoom] = useState(1);
  const [active, setActive] = useState(24);
  const zoomBtn = "flex h-[35px] w-11 items-center justify-center text-[25px]/[35px] font-medium";
  return (
    <div className={cx("relative w-full shrink-0 overflow-hidden rounded-2xl bg-white", className)}>
      <Image src="/images/map.png" alt="Bakının sxematik xəritəsi" fill sizes={sizes} className="object-cover transition-transform duration-300" style={{ transform: `scale(${zoom})` }} />
      {withMarkers && (
        <>
          {markers.map((m) => (
            <button
              key={m.count}
              type="button"
              aria-label={`Bu ərazidə ${m.count} vakansiya`}
              aria-pressed={active === m.count}
              onClick={() => setActive(m.count)}
              style={{ left: m.left, top: m.top }}
              className={cx(
                "absolute flex h-10 w-[58px] items-center justify-center rounded-[30px] text-[15px]/[21px] font-bold text-white transition-colors",
                !m.corner && "-translate-1/2 md:-ml-[31px] lg:ml-0",
                active === m.count ? "bg-orange" : "bg-blue",
              )}
            >
              {m.count}
            </button>
          ))}
          <span role="img" aria-label="Cari mövqeyin" className="absolute top-[68%] left-[40%] size-[18px] rounded-full border-[3px] border-white bg-blue" />
        </>
      )}
      <div className="absolute top-3.5 right-3.5 flex h-[88px] w-11 flex-col items-center rounded-[10px] bg-white">
        <button type="button" aria-label="Yaxınlaşdır" className={zoomBtn} disabled={zoom >= 2} onClick={() => setZoom((z) => z + 0.25)}>+</button>
        <Divider />
        <button type="button" aria-label="Uzaqlaşdır" className={zoomBtn} disabled={zoom <= 1} onClick={() => setZoom((z) => z - 0.25)}>−</button>
      </div>
      {children}
    </div>
  );
}
