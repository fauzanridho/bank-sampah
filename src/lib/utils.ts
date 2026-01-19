// Harga poin per kg untuk setiap jenis sampah
export const WASTE_PRICES: Record<string, number> = {
  PLASTIK: 150,
  KERTAS: 100,
  LOGAM: 300,
  KACA: 75,
  ORGANIK: 50,
  ELEKTRONIK: 500,
};

export const WASTE_LABELS: Record<string, string> = {
  PLASTIK: "Plastik",
  KERTAS: "Kertas",
  LOGAM: "Logam",
  KACA: "Kaca",
  ORGANIK: "Organik",
  ELEKTRONIK: "Elektronik",
};

export const WASTE_ICONS: Record<string, string> = {
  PLASTIK: "🧴",
  KERTAS: "📄",
  LOGAM: "🔩",
  KACA: "🪟",
  ORGANIK: "🍂",
  ELEKTRONIK: "📱",
};

export function calculatePoints(wasteType: string, weight: number): number {
  const pricePerKg = WASTE_PRICES[wasteType] || 0;
  return Math.floor(pricePerKg * weight);
}

export function formatPoints(points: number): string {
  return points.toLocaleString("id-ID");
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatWeight(weight: number): string {
  return `${weight.toFixed(2)} kg`;
}
