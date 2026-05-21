"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "rounded-card border border-brand-navy/10 bg-white font-body text-brand-text",
          title: "font-display text-brand-navy",
          description: "text-brand-muted",
          actionButton: "bg-brand-navy text-white",
          cancelButton: "bg-brand-cream text-brand-navy",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
