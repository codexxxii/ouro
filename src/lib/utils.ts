import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const clerkTheme = {
  variables: {
    // General
    colorBackground: "#18181b",
    colorForeground: "#d4d4d8",
    colorNeutral: "#d4d4d8",
    colorMuted: "#27272a",
    colorMutedForeground: "#a1a1aa",

    // Primary buttons
    colorPrimary: "#d4d4d8",
    colorPrimaryForeground: "#18181b",

    // Inputs
    colorInput: "#18181b",
    colorInputForeground: "#d4d4d8",

    // Borders and focus
    colorBorder: "#3f3f46",
    colorRing: "#71717a",
    colorShadow: "transparent",

    // Status colors
    colorDanger: "#fca5a5",
    colorSuccess: "#86efac",
    colorWarning: "#fcd34d",

    // Typography and geometry
    borderRadius: "0px",
    fontFamily: "inherit",
    fontSize: "14px",
  },

  elements: {
    rootBox: "w-full",

    cardBox: [
      "w-full max-w-md",
      "rounded-none shadow-none",
      "border border-zinc-700",
    ].join(" "),

    card: ["bg-[#18181b]", "rounded-none shadow-none", "gap-6 p-8"].join(" "),

    // Header
    headerTitle: "text-[#d4d4d8] text-2xl font-semibold tracking-tight",

    headerSubtitle: "text-zinc-400 text-sm",

    // Social authentication
    socialButtonsBlockButton: [
      "h-11 rounded-none",
      "border border-zinc-700",
      "bg-transparent text-[#d4d4d8]",
      "shadow-none",
      "hover:bg-zinc-800",
      "transition-colors",
    ].join(" "),

    socialButtonsBlockButtonText: "text-sm font-medium",

    // Divider
    dividerLine: "bg-zinc-700",

    dividerText: "text-zinc-400 text-xs",

    // Form fields
    formFieldLabel: "text-[#d4d4d8] text-sm font-medium",

    formFieldInput: [
      "h-11 rounded-none",
      "bg-transparent text-[#d4d4d8]",
      "border border-zinc-700",
      "shadow-none",
      "placeholder:text-zinc-500",
      "focus:border-zinc-400",
      "focus:ring-0",
      "transition-colors",
    ].join(" "),

    formFieldInputShowPasswordButton: "text-zinc-400 hover:text-[#d4d4d8]",

    formFieldAction: "text-zinc-400 hover:text-[#d4d4d8]",

    formFieldErrorText: "text-red-300 text-xs",

    // Primary button
    formButtonPrimary: [
      "h-11 rounded-none",
      "bg-[#d4d4d8] text-[#18181b]",
      "text-sm font-medium",
      "shadow-none",
      "hover:bg-zinc-100",
      "transition-colors duration-150",
    ].join(" "),

    // Footer
    footer: [
      "bg-[#18181b] bg-none",
      "rounded-none shadow-none",
      "border-t border-zinc-800",
    ].join(" "),

    footerActionText: "text-zinc-400 text-sm",

    footerActionLink: "text-[#d4d4d8] font-medium hover:underline",

    // Identity verification
    identityPreview: "rounded-none border border-zinc-700 shadow-none",

    identityPreviewText: "text-[#d4d4d8]",

    identityPreviewEditButton: "text-zinc-400 hover:text-zinc-200",

    otpCodeFieldInput: [
      "rounded-none",
      "border border-zinc-700",
      "bg-[#18181b] text-[#d4d4d8]",
      "shadow-none",
      "focus:border-zinc-400",
    ].join(" "),

    // Alternative authentication methods
    alternativeMethodsBlockButton: [
      "rounded-none",
      "border border-zinc-700",
      "bg-transparent text-[#d4d4d8]",
      "hover:bg-zinc-800",
      "shadow-none",
    ].join(" "),

    alert: "rounded-none border border-red-900 bg-red-950/30",

    alertText: "text-red-300 text-sm",
  },
};
