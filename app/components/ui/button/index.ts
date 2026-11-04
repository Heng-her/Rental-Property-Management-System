import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Button } from "./Button.vue"

export const buttonVariants = cva(
  "inline-flex items-center justify-center font-semibold transition-all duration-150 select-none outline-none focus-visible:ring-2 focus-visible:ring-offset-1 active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 cursor-pointer whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs focus-visible:ring-emerald-500",
        default:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs focus-visible:ring-emerald-500",
        secondary:
          "bg-slate-100 text-slate-800 hover:bg-slate-200 focus-visible:ring-slate-400",
        destructive:
          "bg-rose-600 text-white hover:bg-rose-700 shadow-xs focus-visible:ring-rose-500",
        danger:
          "bg-rose-600 text-white hover:bg-rose-700 shadow-xs focus-visible:ring-rose-500",
        outline:
          "border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-2xs focus-visible:ring-slate-400",
        ghost:
          "text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-300",
        link:
          "text-emerald-600 underline-offset-4 hover:underline p-0 h-auto active:scale-100",
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs focus-visible:ring-emerald-500",
        warning:
          "bg-amber-500 text-white hover:bg-amber-600 shadow-xs focus-visible:ring-amber-500",
        info:
          "bg-sky-600 text-white hover:bg-sky-700 shadow-xs focus-visible:ring-sky-500",
        "subtle-primary":
          "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/90 ring-1 ring-emerald-500/20 focus-visible:ring-emerald-500",
        "subtle-destructive":
          "bg-rose-50 text-rose-700 hover:bg-rose-100/90 ring-1 ring-rose-500/20 focus-visible:ring-rose-500",
        "subtle-secondary":
          "bg-slate-50 text-slate-700 hover:bg-slate-100 ring-1 ring-slate-200 focus-visible:ring-slate-400",
      },
      size: {
        xs: "h-7 px-2.5 text-[11px] rounded-lg gap-1.5",
        sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
        md: "h-10 px-4 text-sm rounded-xl gap-2",
        default: "h-10 px-4 text-sm rounded-xl gap-2",
        lg: "h-11 px-5 text-sm rounded-xl gap-2.5",
        xl: "h-12 px-6 text-base rounded-2xl gap-3",
        "icon-xs": "h-7 w-7 p-0 rounded-lg shrink-0",
        "icon-sm": "h-8 w-8 p-0 rounded-lg shrink-0",
        icon: "h-10 w-10 p-0 rounded-xl shrink-0",
        "icon-md": "h-10 w-10 p-0 rounded-xl shrink-0",
        "icon-lg": "h-11 w-11 p-0 rounded-xl shrink-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
