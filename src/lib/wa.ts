import { site, type Package, type Service } from "@/config/site";

/**
 * Semua CTA WhatsApp dibangun dari sini.
 * Nomor & template pesan diambil dari src/config/site.ts.
 */
export function waLink(text: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    text
  )}`;
}

export const wa = {
  /** Pesan umum untuk tombol navbar / floating */
  general: () =>
    `Halo ${site.name}, saya ingin konsultasi servis mobil.\n\nMobil saya: (tipe & tahun)\nKeluhan/kebutuhan: `,

  /** Booking per layanan — konteks layanan otomatis terisi */
  booking: (svc?: Service) =>
    svc
      ? `Halo ${site.name}, saya mau *booking ${svc.name}*.\n\nMobil saya: (tipe & tahun)\nKeluhan/kebutuhan: \nTanggal yang diinginkan: \n\nMohon info estimasi biaya dan slot jadwalnya. Terima kasih.`
      : wa.general(),

  /** Pesan khusus servis at home */
  home: () =>
    `Halo ${site.name}, saya mau pesan *Servis at Home*.\n\nNama: \nAlamat kunjungan: \nMobil: (tipe & tahun)\nLayanan yang dibutuhkan: \nTanggal & jam kunjungan: \n\nMohon info ketersediaan timnya. Terima kasih.`,

  /** Pilihan paket harga */
  package: (pkg: Package) =>
    `Halo ${site.name}, saya tertarik dengan *${pkg.name} (${pkg.interval})*.\n\nMobil saya: (tipe & tahun)\nNomor polisi: \nTanggal yang diinginkan: \n\nMohon estimasi biaya dan ketersediaan jadwalnya.`,
};
