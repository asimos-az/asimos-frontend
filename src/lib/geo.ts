export type LngLat = [lng: number, lat: number];

/** Mövqe bilinməyəndə məsafələr Bakının mərkəzindən (28 May) hesablanır. */
export const BAKU: LngLat = [49.8487, 40.3799];

export const cityPoints: Record<string, LngLat> = { Bakı: BAKU, Sumqayıt: [49.6686, 40.5897], Gəncə: [46.3606, 40.6828] };

export const districtPoints: Record<string, LngLat> = {
  Yasamal: [49.8105, 40.3795],
  Nərimanov: [49.8706, 40.4025],
  Nəsimi: [49.8385, 40.3935],
  Səbail: [49.8355, 40.3645],
  Xətai: [49.8905, 40.383],
};

export function distanceKm([lng1, lat1]: LngLat, [lng2, lat2]: LngLat) {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

export const formatKm = (km: number) => `${km.toFixed(1).replace(".", ",")} km`;
