// Referências aproximadas do RJ, em graus [latitude, longitude].
// https://github.com/alanwillms/geoinfo/blob/master/latitude-longitude-bairros.csv
// Complementos locais: Complexo do Alemão e Morro do Estado.
import points from "./bairros-rj.json";
import { normalizeServiceText, type ProximityOrigin } from "./service-filters";

const neighborhoods: Record<string, number[]> = points;
export function distanceToNeighborhood(
  position: GeolocationCoordinates,
  provider: ProximityOrigin,
) {
  const city = normalizeServiceText(provider.city ?? "")
    .replace(/\s*[-/]\s*rj$/, "")
    .trim();
  const name = normalizeServiceText(provider.neighborhood ?? "");
  const point =
    neighborhoods[(city === "rio" || city === "rj" ? "rio de janeiro" : city) + "|" + name];
  if (!point) return Infinity;
  const [lat, lon] = point as [number, number];
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat - position.latitude) * rad) / 2) ** 2 +
    Math.cos(position.latitude * rad) *
      Math.cos(lat * rad) *
      Math.sin(((lon - position.longitude) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1, a)));
}
