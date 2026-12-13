import nails from "@/assets/demo-nails.asset.json";
import braids from "@/assets/demo-braids.asset.json";
import curls from "@/assets/demo-curls.asset.json";
import barber from "@/assets/demo-barber.asset.json";
import makeup from "@/assets/demo-makeup.asset.json";

export type PortfolioPhoto = { url: string; alt: string };

const PHOTOS: Record<string, PortfolioPhoto> = {
  "00000000-0000-0000-0000-000000000003": { url: "/sobrancelhas.webp", alt: "Design de sobrancelhas, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000010": { url: "/estetica.webp", alt: "Máscara de skincare, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000004": { url: "/salao.webp", alt: "Ondas com mechas em tom de mel, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000001": { url: nails.url, alt: "Unhas decoradas em vinho e nude, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000002": { url: braids.url, alt: "Box braids com detalhes dourados, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000007": { url: curls.url, alt: "Cabelo cacheado finalizado, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000008": { url: barber.url, alt: "Corte degradê com desenho na navalha, foto ilustrativa gerada por IA" },
  "00000000-0000-0000-0000-000000000009": { url: makeup.url, alt: "Maquiagem de festa, foto ilustrativa gerada por IA" },
};

export function demoPortfolio(id: string): PortfolioPhoto[] {
  const photo = PHOTOS[id];
  return photo ? [photo] : [];
}
