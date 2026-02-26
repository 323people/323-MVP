import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <Link href="/" className={cn("flex items-center gap-1", className)}>
      <span
        className={cn(
          "font-extrabold tracking-tight text-primary",
          sizeClasses[size]
        )}
      >
        323
      </span>
    </Link>
  );
}
