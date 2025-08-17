import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const Logo = ({ className, size = "md" }: LogoProps) => {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className={cn("font-bold", sizeClasses[size], className)}>
      <span className="text-primary">
        LinkTree
      </span>
      <span className="text-accent">Clone</span>
    </div>
  );
};