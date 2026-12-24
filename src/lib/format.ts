/** Format angka ke Rupiah gaya Indonesia: 285000 -> "Rp 285.000" */
export function formatIDR(value: number): string {
  if (value === 0) return "Gratis";
  return `Rp ${value.toLocaleString("id-ID")}`;
}

/** Versi ringkas untuk tampilan padat: 285000 -> "285rb" */
export function formatIDRShort(value: number): string {
  if (value === 0) return "Gratis";
  if (value % 1000 === 0 && value >= 100000) return `${value / 1000}rb`;
  return value.toLocaleString("id-ID");
}

/** Inisial nama untuk avatar testimoni: "Budi Santoso" -> "BS" */
export function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
