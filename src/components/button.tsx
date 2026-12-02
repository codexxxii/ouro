import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "bg-[#d4d4d8] text-[#18181b] hover:bg-zinc-100",

  outline:
    "border border-zinc-700 bg-transparent text-[#d4d4d8] hover:bg-zinc-800",

  ghost: "bg-transparent text-[#d4d4d8] hover:bg-zinc-800",

  destructive: "bg-red-950 text-red-300 hover:bg-red-900",

  secondary: "bg-zinc-800 text-[#d4d4d8] hover:bg-zinc-700",

  link: "bg-transparent text-[#d4d4d8] underline-offset-4 hover:underline",
};

const sizes = {
  default: "h-10 px-4",
  sm: "h-8 px-3 text-xs",
  lg: "h-12 px-6",
  icon: "size-10",
  "icon-sm": "size-8",
  "icon-lg": "size-12",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export default function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        "flex items-center justify-center gap-2",
        "whitespace-nowrap text-sm font-medium",
        "cursor-pointer select-none",
        "transition-colors duration-150",
        "outline-none",
        "focus-visible:ring-2 focus-visible:ring-zinc-500",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181b]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "[&_svg]:pointer-events-none",
        "[&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

export type { ButtonProps };
