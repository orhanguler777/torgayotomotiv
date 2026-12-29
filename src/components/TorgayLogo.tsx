import React from "react";

interface TorgayLogoProps {
  variant?: "light" | "dark";
  className?: string;
  lazy?: boolean;
}

/**
 * Torgay Otomotiv orijinal kurumsal logosu (şeffaf PNG, açık ve koyu zemin varyantları).
 */
export function TorgayLogo({
  variant = "dark",
  className = "h-10 w-auto",
  lazy = false,
}: TorgayLogoProps) {
  const src =
    variant === "dark"
      ? "/images/torgay-logo-dark.png"
      : "/images/torgay-logo.png";

  return (
    <img
      src={src}
      alt="Torgay Otomotiv"
      width={956}
      height={336}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
}
