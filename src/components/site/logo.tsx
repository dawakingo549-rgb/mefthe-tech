import Image from "next/image";

import { SITE_ASSETS } from "@/config/site-assets";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  lightText?: boolean;
  label?: string;
}

const iconSizes = { sm: "h-6 w-6", md: "h-7 w-7", lg: "h-9 w-9" };
const textSizes = { sm: "text-sm", md: "text-base", lg: "text-xl" };

export function Logo({
  className = "",
  size = "md",
  lightText = true,
  label = "Mefthe Tech",
}: LogoProps) {
  return (
    <span className={"inline-flex shrink-0 items-center gap-2.5 " + className}>
      <Image
        src={SITE_ASSETS.brand.logo}
        alt=""
        aria-hidden="true"
        width={40}
        height={36}
        sizes="36px"
        className={iconSizes[size] + " shrink-0"}
      />
      <span
        className={
          "font-display " +
          textSizes[size] +
          " whitespace-nowrap font-bold tracking-tight " +
          (lightText ? "text-[#F4F6FA]" : "text-slate-950")
        }
      >
        {label}
      </span>
    </span>
  );
}