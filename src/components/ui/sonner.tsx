"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-ink" />,
        info: <InfoIcon className="size-4 text-ink" />,
        warning: <TriangleAlertIcon className="size-4 text-ink" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin text-ink-muted" />,
      }}
      style={
        {
          "--normal-bg": "#ffffff",
          "--normal-text": "#20221d",
          "--normal-border": "#eaece5",
          "--border-radius": "1rem",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "font-sans shadow-[0_16px_40px_-16px_rgba(32,34,29,0.18)] border border-border",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
