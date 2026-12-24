import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ---------- Container ---------- */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/* ---------- Heading seksi dengan nomor mono ---------- */
export function SectionHead({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="font-mono text-xs font-semibold text-accent">
          /{index}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          {eyebrow}
        </span>
        <span
          className={cn("h-px w-14 bg-line-strong", align === "center" && "hidden")}
          aria-hidden
        />
      </div>
      <h2 className="mt-4 display-title text-3xl sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* ---------- Tombol / link CTA ---------- */
type ButtonVariant = "wa" | "primary" | "dark" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  // Hijau WhatsApp — dipakai untuk CTA konversi utama
  wa: "bg-wa text-white shadow-lg shadow-wa/25 hover:brightness-110 active:brightness-95",
  // Amber brand — CTA sekunder yang menonjol
  primary:
    "bg-accent text-accent-ink shadow-lg shadow-accent/30 hover:brightness-110 active:brightness-95",
  dark: "bg-ink text-bg hover:opacity-85",
  outline:
    "border border-line-strong bg-panel/60 text-ink backdrop-blur hover:border-accent hover:text-accent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-6 text-[15px]",
};

export function CtaButton({
  href,
  variant = "wa",
  size = "md",
  className,
  children,
  external = false,
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls = cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold tracking-tight transition-all duration-200",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/* ---------- Chip label kecil ---------- */
export function Chip({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
