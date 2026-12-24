"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Toggle tema tanpa state React — ikon dikendalikan CSS via class .dark
 * pada <html>, sehingga tidak ada risiko hydration mismatch.
 * Tema bawaan: gelap.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* abaikan bila storage diblokir */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ganti mode terang / gelap"
      title="Ganti mode terang / gelap"
      className={`grid size-10 place-items-center rounded-lg border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent ${className ?? ""}`}
    >
      <Sun className="size-[18px] hidden dark:block" aria-hidden />
      <Moon className="size-[18px] block dark:hidden" aria-hidden />
    </button>
  );
}
