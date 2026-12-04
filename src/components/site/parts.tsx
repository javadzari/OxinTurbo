import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowLeft, ArrowUpLeft, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { CONTACT, whatsappInquiry } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Photo, type PhotoName } from "./Photo";

export const cta = cva(
  "inline-flex h-12 items-center justify-center gap-2.5 px-6 text-[15px] font-semibold transition-colors duration-200",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-glow hover:shadow-glow",
        outline: "border border-line text-foreground hover:border-primary hover:text-primary",
        quiet: "h-auto px-0 text-primary hover:text-primary-glow",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);
export type CtaVariant = VariantProps<typeof cta>["variant"];

export type PagePath =
  | "/services"
  | "/technologies"
  | "/guide"
  | "/troubleshooting"
  | "/about"
  | "/contact"
  | "/installation"
  | "/mistakes"
  | "/diagnosis"
  | "/faq"
  | "/glossary"
  | "/turbo-diagnostics-library"
  | "/foton-tunland-diesel-turbo-diagnostics"
  | "/repair-gallery"
  | "/turbo-selector"
  | "/turbocharger";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[82rem] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/** Small section label: optional mono code tag plus a Persian label. */
export function Eyebrow({ code, children }: { code?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-medium text-steel">
      {code ? (
        <span className="tech border border-primary px-2 py-0.5 text-xs leading-5 text-primary">
          {code}
        </span>
