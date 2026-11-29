export const haversineKm = (a, b) => {
  const R = 6371, rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
export const travelMin = (a, b) => Math.max(3, Math.round(((haversineKm(a, b) * 1.3) / 30) * 60)); // ước tính ~30km/h
export const buildJourney = (places, interests, count) => {
  const pool = places.filter((p) => !interests.length || interests.includes(p.category));
  if (!pool.length) return [];
  const route = [pool[0]], rest = pool.slice(1);
  while (route.length < count && rest.length) {
    const last = route[route.length - 1];
    rest.sort((x, y) => haversineKm(last, x) - haversineKm(last, y));
    route.push(rest.shift());
  }
  return route.map((p) => p.id);
};
